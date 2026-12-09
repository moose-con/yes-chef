import { useRef, useState } from 'react';
import { mixedContentProblem, testConnection } from '../lib/ai';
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

      <AiSettings />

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
  const [endpoint, setEndpoint] = useState(s.aiEndpoint);
  const [model, setModel] = useState(s.aiModel);
  const [test, setTest] = useState<{ ok: boolean; message: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const set = (patch: Partial<S>) => update((p) => withSettings(p, patch));
  const warn = mixedContentProblem(endpoint);
  const origin = location.origin;

  async function runTest() {
    setBusy(true);
    set({ aiEndpoint: endpoint.trim(), aiModel: model.trim() });
    setTest(await testConnection({ endpoint, model }));
    setBusy(false);
  }

  return (
    <section className="card ai-settings">
      <h2>Capstone AI (DeepSeek R1 via Ollama)</h2>
      <label className="row small">
        <input type="checkbox" checked={s.aiEnabled} onChange={(e) => set({ aiEnabled: e.target.checked })} /> Offer “Generate with DeepSeek R1” in the capstone
        builder (the instant rule-based menu is always available)
      </label>
      <label className="field">
        <span className="small">Ollama address</span>
        <input value={endpoint} onChange={(e) => setEndpoint(e.target.value)} onBlur={() => set({ aiEndpoint: endpoint.trim() })} autoCapitalize="off" spellCheck={false} placeholder="https://moore-ai.your-tailnet.ts.net" />
      </label>
      <label className="field">
        <span className="small">Model</span>
        <input value={model} onChange={(e) => setModel(e.target.value)} onBlur={() => set({ aiModel: model.trim() })} autoCapitalize="off" spellCheck={false} />
      </label>
      {warn && <p className="small error">{warn}</p>}
      <button className="btn" onClick={runTest} disabled={busy}>
        {busy ? 'Testing…' : 'Test connection'}
      </button>
      {test && <p className={`small ${test.ok ? 'ok' : 'error'}`}>{test.ok ? '✓ ' : '✗ '}{test.message}</p>}
      <details className="small howto">
        <summary>How to connect (one-time, on the computer running Ollama)</summary>
        <p>
          This app is served over https, so it can only reach Ollama at an https address (or at http://localhost in Chrome, on the same Mac that runs Ollama).
          With Tailscale you get a proper https address that works on the Mac and the iPhone:
        </p>
        <ol>
          <li>
            Let Ollama accept requests from this app. On a Mac:{' '}
            <code>launchctl setenv OLLAMA_ORIGINS "{origin}"</code>, then quit and reopen Ollama. (Ollama installed as a Linux service:{' '}
            <code>sudo systemctl edit ollama</code> and add <code>Environment="OLLAMA_ORIGINS={origin}"</code>, then <code>sudo systemctl restart ollama</code>.)
          </li>
          <li>
            Give it an https address on your tailnet: <code>tailscale serve --bg 11434</code>. It prints an address like{' '}
            <code>https://moore-ai.your-tailnet.ts.net</code>. Enable HTTPS certificates in the Tailscale admin console if it asks.
          </li>
          <li>Paste that https address above and tap Test connection. On the iPhone, keep the Tailscale app connected.</li>
          <li>
            Still a 403 with OLLAMA_ORIGINS set? Ollama only answers its own hostname when it listens on localhost. Also set <code>OLLAMA_HOST=0.0.0.0</code> the same way and restart it.
          </li>
          <li>
            Make sure the model is installed: <code>ollama pull {model || 'deepseek-r1:32b'}</code>.
          </li>
        </ol>
      </details>
    </section>
  );
}
