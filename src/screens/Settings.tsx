import { useRef, useState } from 'react';
import { useStore } from '../lib/store';
import { exportFilename, exportJson, parseImport } from '../lib/storage';
import { resetProgress } from '../lib/defaults';
import { courseStats, withSettings } from '../lib/progress';
import { go, href } from '../lib/router';
import type { Settings as S } from '../types';

export function Settings() {
  const { progress, update, replace, saveError, sync } = useStore();
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const s = progress.settings;
  const set = (patch: Partial<S>) => update((p) => withSettings(p, patch));

  async function doExport() {
    const json = exportJson(progress);
    const name = exportFilename();
    const file = new File([json], name, { type: 'application/json' });
    // iPhone: the share sheet ("Save to Files", AirDrop to the Mac). Mac: a normal download.
    try {
      if (navigator.canShare?.({ files: [file] }) && /iPhone|iPad|iPod/.test(navigator.userAgent)) {
        await navigator.share({ files: [file], title: 'Yes, Chef! progress' });
        setMsg({ kind: 'ok', text: 'Exported.' });
        return;
      }
    } catch (e) {
      if ((e as Error).name === 'AbortError') return;
    }
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    setMsg({ kind: 'ok', text: `Saved ${name}.` });
  }

  async function doImport(f: File) {
    try {
      const incoming = parseImport(await f.text());
      const st = courseStats(incoming);
      if (!confirm(`Replace the progress on this device with the export (${st.done} lessons done)? This can’t be undone.`)) return;
      replace(incoming);
      setMsg({ kind: 'ok', text: 'Progress imported.' });
    } catch (e) {
      setMsg({ kind: 'err', text: (e as Error).message });
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  return (
    <div className="page settings">
      <div className="kicker">Settings</div>
      <h1>Your station</h1>

      {saveError && <div className="notice err">⚠ Progress couldn’t be saved on this device (storage full or blocked). Export a backup now.</div>}

      <section className="card">
        <h2>Lesson unlocking</h2>
        <div className="seg" role="radiogroup" aria-label="Unlock mode">
          <button role="radio" aria-checked={s.unlockMode === 'guided'} className={s.unlockMode === 'guided' ? 'on' : ''} onClick={() => set({ unlockMode: 'guided' })}>
            Guided path
          </button>
          <button role="radio" aria-checked={s.unlockMode === 'free'} className={s.unlockMode === 'free' ? 'on' : ''} onClick={() => set({ unlockMode: 'free' })}>
            Free browsing
          </button>
        </div>
        <p className="muted small">
          Guided: lessons open once the skills they build on are at least “Practicing”, like a real school. Free: everything is open.
        </p>
      </section>

      <section className="card">
        <h2>Theme</h2>
        <div className="seg" role="radiogroup" aria-label="Theme">
          {(['system', 'light', 'dark'] as const).map((t) => (
            <button key={t} role="radio" aria-checked={s.theme === t} className={s.theme === t ? 'on' : ''} onClick={() => set({ theme: t })}>
              {t === 'system' ? 'Match device' : t === 'light' ? 'Light' : 'Dark'}
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Profile & pacing</h2>
        <p className="muted small">
          {s.skillLevel[0].toUpperCase() + s.skillLevel.slice(1)} cook · {s.sessionsPerWeek} × {s.timePerSession} min/week · {s.equipment.length} pieces of kit
        </p>
        <a className="btn" href={href('onboarding')}>
          Re-run onboarding
        </a>
      </section>

      <section className="card">
        <h2>Sync between Mac & iPhone</h2>
        {sync.enabled ? (
          <p className="small">
            {sync.status === 'error' ? <span className="error">⚠ {sync.error}</span> : sync.status === 'syncing' ? 'Syncing…' : `✓ On${sync.lastSyncedAt ? `, last synced ${new Date(sync.lastSyncedAt).toLocaleTimeString()}` : ''}.`}
          </p>
        ) : (
          <p className="small">Off. Progress stays on this device only. Turn it on so a box ticked on the iPhone shows up on the Mac, and vice versa.</p>
        )}
        <a className="btn primary" href={href('sync')}>
          {sync.enabled ? 'Sync settings' : 'Set up sync'}
        </a>
      </section>

      <section className="card">
        <h2>Backup file</h2>
        <p className="small">
          Save a copy of all your progress as a file, or restore one. On iPhone, Export opens the share sheet, so you can save it to Files or AirDrop it.
        </p>
        <div className="row">
          <button className="btn primary" onClick={doExport}>
            Export progress
          </button>
          <button className="btn" onClick={() => fileRef.current?.click()}>
            Import progress…
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => e.target.files?.[0] && doImport(e.target.files[0])}
          />
        </div>
        {msg && <p className={`small ${msg.kind === 'err' ? 'error' : 'ok'}`}>{msg.text}</p>}
      </section>

      <section className="card danger">
        <h2>Start over</h2>
        <p className="small">Erases all progress, notes and settings on this device.</p>
        <button
          className="btn"
          onClick={() => {
            if (confirm('Erase all progress on this device? Export first if you want a backup.')) {
              replace(resetProgress());
              go('onboarding');
            }
          }}
        >
          Reset everything
        </button>
      </section>

      <p className="muted small center">Yes, Chef! v{__APP_VERSION__} · works offline</p>
    </div>
  );
}
