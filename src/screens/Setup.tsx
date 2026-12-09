import { useState } from 'react';
import { useStore } from '../lib/store';
import { withSettings } from '../lib/progress';
import { href } from '../lib/router';
import { SETUP, SETUP_COUNT } from '../content/setup';

function CopyBlock({ cmd }: { cmd: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="cmd">
      <pre>{cmd}</pre>
      <button
        className="btn small"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(cmd);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            /* fall back to selecting the text by hand */
          }
        }}
      >
        {copied ? 'Copied ✓' : 'Copy'}
      </button>
    </div>
  );
}

export function Setup() {
  const { progress, update } = useStore();
  const done = new Set(progress.settings.setupDone ?? []);
  const toggle = (id: string) =>
    update((p) => {
      const cur = new Set(p.settings.setupDone ?? []);
      if (cur.has(id)) cur.delete(id);
      else cur.add(id);
      return withSettings(p, { setupDone: [...cur] });
    });

  return (
    <div className="page setup">
      <a className="back" href={href('settings')}>
        ← Settings
      </a>
      <div className="kicker">Final setup · phases 4–5</div>
      <h1>Home AI machine checklist</h1>
      <p className="muted">
        Everything left to do so DeepSeek R1 menus work on the Mac and the iPhone, and the app is installed and offline-ready. Ticks sync between your devices.
      </p>
      <div className="bar" aria-label={`${done.size} of ${SETUP_COUNT} done`}>
        <span style={{ width: `${(done.size / SETUP_COUNT) * 100}%` }} />
      </div>
      <p className="small muted">
        {done.size} of {SETUP_COUNT} done
      </p>
      {SETUP.map((g) => (
        <section key={g.id} className="card setup-group">
          <h2>{g.title}</h2>
          <p className="small muted">{g.where}</p>
          <ol className="setup-list">
            {g.items.map((it, i) => {
              const key = `${g.id}.${it.id}`;
              return (
                <li key={key} className={done.has(key) ? 'done' : ''}>
                  <label className="setup-head">
                    <input type="checkbox" checked={done.has(key)} onChange={() => toggle(key)} />
                    <span>
                      <span className="setup-num">{i + 1}.</span> {it.title}
                    </span>
                  </label>
                  {it.body && <p className="small">{it.body}</p>}
                  {it.cmd && <CopyBlock cmd={it.cmd} />}
                  {it.alt && (
                    <>
                      <p className="small muted">{it.alt.label}:</p>
                      <CopyBlock cmd={it.alt.cmd} />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      ))}
      {done.size >= SETUP_COUNT && <div className="notice">All set. Yes, Chef!</div>}
    </div>
  );
}
