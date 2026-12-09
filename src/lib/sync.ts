import type { Progress } from '../types';
import { normalize } from './storage';
import { canonical, mergeProgress } from './merge';

// Sync = one JSON file in a private GitHub repo, read and written with a fine-grained token
// that can touch only that repo. No server of our own; the token never leaves this device except to api.github.com.

export interface SyncConfig {
  owner: string;
  repo: string;
  path: string;
  token: string;
}

export const DEFAULT_SYNC: Omit<SyncConfig, 'token'> = { owner: 'moose-con', repo: 'yes-chef-data', path: 'progress.json' };

const KEY = 'yes-chef-sync:v1'; // deliberately not "yes-chef:" — never part of progress or exports

export function loadSyncConfig(): SyncConfig | null {
  try {
    const c = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return c && c.token && c.owner && c.repo ? { path: DEFAULT_SYNC.path, ...c } : null;
  } catch {
    return null;
  }
}

export function saveSyncConfig(c: SyncConfig | null) {
  if (c) localStorage.setItem(KEY, JSON.stringify(c));
  else localStorage.removeItem(KEY);
}

export class SyncError extends Error {
  constructor(message: string, readonly fatal = false) {
    super(message);
  }
}

const API = 'https://api.github.com';

async function gh(cfg: SyncConfig, url: string, init: RequestInit = {}): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(API + url, {
      ...init,
      cache: 'no-store',
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        ...(init.body ? { 'Content-Type': 'application/json' } : {})
      }
    });
  } catch {
    throw new SyncError('Offline. Your changes are saved here and will sync when you’re back online.');
  }
  if (res.status === 401) throw new SyncError('GitHub rejected the token (expired or mistyped). Reconnect sync in Settings.', true);
  return res;
}

const b64encode = (s: string) => {
  let bin = '';
  new TextEncoder().encode(s).forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
};
const b64decode = (s: string) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, '')), (c) => c.charCodeAt(0)));

const fileUrl = (c: SyncConfig) => `/repos/${encodeURIComponent(c.owner)}/${encodeURIComponent(c.repo)}/contents/${c.path.split('/').map(encodeURIComponent).join('/')}`;

/** Checks the token can read and write the repo. Used when connecting. */
export async function testConnection(cfg: SyncConfig): Promise<void> {
  const res = await gh(cfg, `/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}`);
  if (res.status === 404 || res.status === 403) {
    // Say whose token it is — the usual cause is a token that wasn't given this repository.
    const who = await gh(cfg, '/user').then((r) => (r.ok ? r.json() : null)).catch(() => null);
    throw new SyncError(
      `GitHub says this token${who?.login ? ` (for ${who.login})` : ''} can’t see ${cfg.owner}/${cfg.repo} (error ${res.status}). ` +
        `Fix: on GitHub open Settings → Developer settings → Fine-grained tokens → Yes Chef sync → Edit. Under Repository access choose “Only select repositories” and add ${cfg.repo}, ` +
        `and under Repository permissions set Contents to “Read and write”. Save (the token stays the same), then tap Connect again.`,
      true
    );
  }
  if (!res.ok) throw new SyncError(`GitHub error ${res.status}.`);
  const repo = await res.json();
  if (repo.permissions && !repo.permissions.push)
    throw new SyncError('The token can read the repository but not write to it. Give it “Contents: Read and write”.', true);
}

async function pull(cfg: SyncConfig): Promise<{ sha: string | null; data: Progress | null }> {
  const res = await gh(cfg, fileUrl(cfg));
  if (res.status === 404) return { sha: null, data: null };
  if (res.status === 403) throw new SyncError('The token doesn’t have access to the sync repository.', true);
  if (!res.ok) throw new SyncError(`GitHub error ${res.status} while reading progress.`);
  const body = await res.json();
  try {
    const json = JSON.parse(b64decode(body.content));
    return { sha: body.sha, data: normalize(json.progress ?? json) };
  } catch {
    throw new SyncError('The synced progress file is damaged. Export a backup, then ask Claude to repair it.', true);
  }
}

async function push(cfg: SyncConfig, data: Progress, sha: string | null): Promise<'ok' | 'conflict'> {
  const body = JSON.stringify({
    message: `Sync progress (${new Date().toISOString()})`,
    content: b64encode(JSON.stringify({ app: 'yes-chef', progress: data }, null, 1)),
    ...(sha ? { sha } : {})
  });
  const res = await gh(cfg, fileUrl(cfg), { method: 'PUT', body });
  if (res.status === 409 || res.status === 422) return 'conflict'; // the other device wrote first
  if (res.status === 403 || res.status === 404) throw new SyncError('The token can’t write to the sync repository.', true);
  if (!res.ok) throw new SyncError(`GitHub error ${res.status} while saving progress.`);
  return 'ok';
}

/** Pull → merge → push (only if something changed). Returns the merged progress to keep locally. */
export async function syncOnce(cfg: SyncConfig, local: Progress): Promise<Progress> {
  for (let attempt = 0; attempt < 4; attempt++) {
    const remote = await pull(cfg);
    const merged = remote.data ? mergeProgress(local, remote.data) : local;
    if (remote.data && canonical(merged) === canonical(remote.data)) return merged;
    if ((await push(cfg, merged, remote.sha)) === 'ok') return merged;
    local = merged; // someone else wrote in between: re-pull and merge again
  }
  throw new SyncError('Couldn’t save. Both devices were writing at once. Will retry shortly.');
}
