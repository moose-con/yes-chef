import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Progress } from '../types';
import { load, save } from './storage';
import { canonical, mergeProgress } from './merge';
import { loadSyncConfig, saveSyncConfig, syncOnce, SyncError, type SyncConfig } from './sync';

export interface SyncState {
  enabled: boolean;
  status: 'off' | 'idle' | 'syncing' | 'error';
  lastSyncedAt?: string;
  error?: string;
}

interface Store {
  progress: Progress;
  update: (fn: (p: Progress) => Progress) => void;
  replace: (p: Progress) => void;
  saveError: boolean;
  sync: SyncState;
  syncNow: () => Promise<void>;
  connectSync: (cfg: SyncConfig) => Promise<void>;
  disconnectSync: () => void;
}

const Ctx = createContext<Store | null>(null);

const DEBOUNCE_MS = 2000; // after a change, wait for a quiet moment before uploading
const POLL_MS = 60_000; // while open, check for changes made on the other device

export function StoreProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(load);
  const [saveError, setSaveError] = useState(false);
  const [sync, setSync] = useState<SyncState>(() =>
    loadSyncConfig() ? { enabled: true, status: 'idle' } : { enabled: false, status: 'off' }
  );

  const first = useRef(true);
  const progressRef = useRef(progress);
  const cfgRef = useRef<SyncConfig | null>(loadSyncConfig());
  const syncedRef = useRef<string | null>(null); // canonical JSON of the last state known to match the synced copy
  const running = useRef(false);
  const again = useRef(false);
  const timer = useRef<number>();
  progressRef.current = progress;

  const runSync = useCallback(async () => {
    const cfg = cfgRef.current;
    if (!cfg) return;
    if (running.current) {
      again.current = true;
      return;
    }
    running.current = true;
    setSync((s) => ({ ...s, status: 'syncing' }));
    try {
      const snapshot = progressRef.current;
      const merged = await syncOnce(cfg, snapshot);
      const mergedKey = canonical(merged);
      syncedRef.current = mergedKey;
      setProgress((cur) => {
        if (cur !== snapshot) {
          again.current = true; // edited during the sync: fold in and go again
          return mergeProgress(cur, merged);
        }
        return canonical(cur) === mergedKey ? cur : merged;
      });
      setSync({ enabled: true, status: 'idle', lastSyncedAt: new Date().toISOString() });
    } catch (e) {
      const err = e instanceof SyncError ? e : new SyncError('Sync failed. Will retry.');
      setSync((s) => ({ ...s, status: 'error', error: err.message }));
    } finally {
      running.current = false;
      if (again.current) {
        again.current = false;
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(runSync, 300);
      }
    }
  }, []);

  // Save locally on every change; schedule an upload if it differs from what's synced.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setSaveError(!save(progress));
    if (cfgRef.current && canonical(progress) !== syncedRef.current) {
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(runSync, DEBOUNCE_MS);
    }
  }, [progress, runSync]);

  // Sync triggers: app opened, brought to front, back online, every minute while open; flush when hidden.
  useEffect(() => {
    runSync();
    const onVis = () => {
      window.clearTimeout(timer.current);
      runSync(); // visible: pick up the other device's changes; hidden: upload before iOS suspends us
    };
    const onOnline = () => runSync();
    const poll = window.setInterval(() => document.visibilityState === 'visible' && runSync(), POLL_MS);
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('online', onOnline);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('online', onOnline);
      window.clearInterval(poll);
    };
  }, [runSync]);

  // Another tab/window changed progress (e.g. Mac with two windows) — pick it up.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key?.startsWith('yes-chef:')) setProgress(load());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const update = useCallback((fn: (p: Progress) => Progress) => setProgress((p) => fn(p)), []);
  const replace = useCallback((p: Progress) => setProgress(p), []);

  const connectSync = useCallback(
    async (cfg: SyncConfig) => {
      saveSyncConfig(cfg);
      cfgRef.current = cfg;
      syncedRef.current = null;
      setSync({ enabled: true, status: 'idle' });
      await runSync();
    },
    [runSync]
  );

  const disconnectSync = useCallback(() => {
    saveSyncConfig(null);
    cfgRef.current = null;
    syncedRef.current = null;
    setSync({ enabled: false, status: 'off' });
  }, []);

  return (
    <Ctx.Provider value={{ progress, update, replace, saveError, sync, syncNow: runSync, connectSync, disconnectSync }}>
      {children}
    </Ctx.Provider>
  );
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore outside StoreProvider');
  return s;
}
