import type { Progress } from '../types';
import { freshProgress, DEFAULT_SETTINGS } from './defaults';

const KEY = 'yes-chef:progress:v1';

/** Fill any fields missing from older/partial saves so the app never crashes on load. */
export function normalize(raw: unknown): Progress {
  const base = freshProgress();
  if (!raw || typeof raw !== 'object') return base;
  const p = raw as Partial<Progress>;
  return {
    schemaVersion: 1,
    perLesson: p.perLesson && typeof p.perLesson === 'object' ? p.perLesson : {},
    perSkill: p.perSkill && typeof p.perSkill === 'object' ? p.perSkill : {},
    activeDays: Array.isArray(p.activeDays) ? p.activeDays.filter((d) => typeof d === 'string') : [],
    lastActive: p.lastActive,
    lastLessonId: p.lastLessonId,
    capstones: Array.isArray(p.capstones) ? p.capstones : [],
    settings: { ...DEFAULT_SETTINGS, ...(p.settings ?? {}) },
    settingsUpdatedAt: p.settingsUpdatedAt,
    epoch: p.epoch
  };
}

export function load(): Progress {
  try {
    const s = localStorage.getItem(KEY);
    return s ? normalize(JSON.parse(s)) : freshProgress();
  } catch {
    return freshProgress();
  }
}

export function save(p: Progress): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
    return true;
  } catch {
    return false;
  }
}

/** Ask the browser not to evict our data (important on iOS). Best effort. */
export async function requestPersistence(): Promise<boolean> {
  try {
    if (navigator.storage?.persist) return await navigator.storage.persist();
  } catch {
    /* ignore */
  }
  return false;
}

// ---- Export / import (moves progress between Mac and iPhone) ----

export interface ExportFile {
  app: 'yes-chef';
  exportedAt: string;
  progress: Progress;
}

export function exportJson(p: Progress): string {
  const file: ExportFile = { app: 'yes-chef', exportedAt: new Date().toISOString(), progress: p };
  return JSON.stringify(file, null, 2);
}

export function parseImport(text: string): Progress {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('That file isn’t valid JSON.');
  }
  const f = data as Partial<ExportFile>;
  if (!f || f.app !== 'yes-chef' || !f.progress) throw new Error('That file isn’t a Yes, Chef! progress export.');
  if ((f.progress as Progress).schemaVersion !== 1) throw new Error('This export is from a newer version of the app.');
  return normalize(f.progress);
}

export function exportFilename(): string {
  return `yes-chef-progress-${new Date().toISOString().slice(0, 10)}.json`;
}
