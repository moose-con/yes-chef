import { useRef, useState } from 'react';
import { mixedContentProblem, testConnection } from '../lib/ai';
import { isIOS, isStandalone, saveDevice, useDevice } from '../lib/device';
import { useStore } from '../lib/store';
import { exportFilename, exportJson, parseImport } from '../lib/storage';
import { resetProgress } from '../lib/defaults';
import { courseStats, withSettings } from '../lib/progress';
import { go, href } from '../lib/router';
import type { Settings as S } from '../types';
import { SETUP_COUNT } from '../content/setup';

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

      <a className="card setup-link" href={href('setup')}>
        <strong>Home AI machine setup checklist</strong>
        <span className="small muted">
          {(progress.settings.setupDone ?? []).length} of {SETUP_COUNT} done: Ollama, Tailscale, iPhone install
        </span>
      </a>

      <InstallSettings />

      <AiSettings />

      <DeviceSettings />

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

function AiSettings() {
  const { progress, update } = useStore();
  const s = progress.settings;
  const device = useDevice();
  const [primary, setPrimary] = useState(device.aiPrimary);
  const [backup, setBackup] = useState(device.aiBackup);
  const [model, setModel] = useState(s.aiModel);
  const [tests, setTests] = useState<Record<string, { ok: boolean; message: string } | 'busy'>>({});
  const set = (patch: Partial<S>) => update((p) => withSettings(p, patch));
  const ios = isIOS();

  async function runTest(which: 'primary' | 'backup') {
    const endpoint = (which === 'primary' ? primary : backup).trim();
    saveDevice({ aiPrimary: primary.trim(), aiBackup: backup.trim() });
    set({ aiModel: model.trim() });
    setTests((t) => ({ ...t, [which]: 'busy' }));
    const r = endpoint ? await testConnection({ endpoint, model: model.trim() }) : { ok: false, message: 'Enter an address first.' };
    setTests((t) => ({ ...t, [which]: r }));
  }
  const result = (which: 'primary' | 'backup') => {
    const t = tests[which];
    if (!t) return null;
    if (t === 'busy') return <p className="small muted">Testing…</p>;
    return <p className={`small ${t.ok ? 'ok' : 'error'}`}>{t.ok ? '✓ ' : '✗ '}{t.message}</p>;
  };
  const field = (which: 'primary' | 'backup', label: string, value: string, setValue: (v: string) => void, placeholder: string) => {
    const warn = value.trim() ? mixedContentProblem(value) : null;
    return (
      <div className="ai-field">
        <label className="field">
          <span className="small">{label}</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={() => saveDevice(which === 'primary' ? { aiPrimary: value.trim() } : { aiBackup: value.trim() })}
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            inputMode="url"
            placeholder={placeholder}
          />
        </label>
        {warn && <p className="small error">{warn}</p>}
        <button className="btn small" onClick={() => runTest(which)} disabled={tests[which] === 'busy'}>
          Test
        </button>
        {result(which)}
      </div>
    );
  };

  return (
    <section className="card ai-settings">
      <h2>Capstone AI (DeepSeek R1 via Ollama)</h2>
      <label className="row small">
        <input type="checkbox" checked={s.aiEnabled} onChange={(e) => set({ aiEnabled: e.target.checked })} /> Offer “Generate with DeepSeek R1” in the capstone
        builder (the instant rule-based menu is always there as the fallback)
      </label>
      <p className="small muted">
        Addresses are saved <strong>on this {ios ? 'iPhone' : 'computer'} only</strong> (they don't sync), because each device reaches Ollama differently. The app
        tries the first address, then the backup, then falls back to the instant menu.
      </p>
      {field('primary', `Ollama address on this ${ios ? 'iPhone' : 'computer'}`, primary, setPrimary, ios ? 'https://moore-ai.your-tailnet.ts.net' : 'http://localhost:11434')}
      {field('backup', 'Backup address (optional)', backup, setBackup, ios ? '' : 'https://moore-ai.your-tailnet.ts.net')}
      <label className="field">
        <span className="small">Model (same on every device)</span>
        <input value={model} onChange={(e) => setModel(e.target.value)} onBlur={() => set({ aiModel: model.trim() })} autoCapitalize="off" spellCheck={false} />
      </label>
      <p className="small muted">
        {ios
          ? 'On the iPhone, use the https://…ts.net address from tailscale serve. iOS blocks plain http:// addresses (like http://100.x.x.x:11434) from this app.'
          : 'On the Mac that runs Ollama, http://localhost:11434 works in Chrome (allow the one-time “access other apps and services on this device” prompt). In Safari, or on another computer, use the https://…ts.net address.'}{' '}
        Step-by-step: <a href={href('setup')}>the home AI machine checklist</a>.
      </p>
    </section>
  );
}

function DeviceSettings() {
  const device = useDevice();
  return (
    <section className="card">
      <h2>Text size on this device</h2>
      <div className="seg" role="radiogroup" aria-label="Text size">
        {(['standard', 'large'] as const).map((t) => (
          <button key={t} role="radio" aria-checked={device.textSize === t} className={device.textSize === t ? 'on' : ''} onClick={() => saveDevice({ textSize: t })}>
            {t === 'standard' ? 'Standard' : 'Large (read it from the stove)'}
          </button>
        ))}
      </div>
    </section>
  );
}

function InstallSettings() {
  const ios = isIOS();
  const installed = isStandalone();
  return (
    <section className="card">
      <h2>Install</h2>
      {installed ? (
        <p className="small ok">✓ Running as an installed app. It works offline.</p>
      ) : ios ? (
        <ol className="small">
          <li>Open this page in <strong>Safari</strong>.</li>
          <li>Tap <strong>Share</strong> (the square with an arrow).</li>
          <li>Tap <strong>Add to Home Screen</strong>, then <strong>Add</strong>.</li>
          <li>Open Yes, Chef! from the new icon. It runs full-screen, and works offline after the first open.</li>
        </ol>
      ) : (
        <p className="small">
          Chrome: click the install icon at the right end of the address bar (or ⋮ → Cast, save and share → Install page as app). Safari: File → Add to Dock. Either way it
          opens in its own window and works offline.
        </p>
      )}
    </section>
  );
}
