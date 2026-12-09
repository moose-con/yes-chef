import { useEffect, useRef, useState } from 'react';
import { useStore } from '../lib/store';
import { href } from '../lib/router';
import { clock, dishName, ROLE_LABEL } from '../lib/capstone';
import { Empty } from '../components/ui';
import { saveCapstone } from './Capstone';
import type { Capstone, ServiceRun, ServiceStep } from '../types';

// "Run the dinner" (§13.3): a timed checklist that walks through cooking and plating every course in order.

export function simNow(run: ServiceRun, now = Date.now()): number {
  const paused = run.pausedTotalMs + (run.pausedAt ? now - Date.parse(run.pausedAt) : 0);
  const end = run.finishedAt ? Date.parse(run.finishedAt) : now;
  return run.startSim + ((end - Date.parse(run.startedAt) - paused) / 60000) * run.speed;
}

function minutesUntilDinner(dinnerTime: string): number {
  const [h, m] = dinnerTime.split(':').map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return (Date.now() - d.getTime()) / 60000; // negative = before the first course
}

const fmt = (min: number) => {
  const s = Math.round(Math.abs(min) * 60);
  const h = Math.floor(s / 3600);
  const mm = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return h ? `${h}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}` : `${mm}:${String(ss).padStart(2, '0')}`;
};

let audio: AudioContext | null = null;
function beep() {
  try {
    audio ??= new AudioContext();
    [0, 0.25].forEach((t) => {
      const o = audio!.createOscillator();
      const g = audio!.createGain();
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, audio!.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.3, audio!.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, audio!.currentTime + t + 0.18);
      o.connect(g).connect(audio!.destination);
      o.start(audio!.currentTime + t);
      o.stop(audio!.currentTime + t + 0.2);
    });
    navigator.vibrate?.([200, 80, 200]);
  } catch {
    /* sound is optional */
  }
}

export function Service({ id }: { id: string }) {
  const { progress, update } = useStore();
  const cap = progress.capstones.find((c) => c.id === id && !c.deleted);
  const [, setTick] = useState(0);
  const [sound, setSound] = useState(true);
  const announced = useRef<Set<string>>(new Set());
  const wake = useRef<{ release: () => Promise<void> } | null>(null);

  const run = cap?.service;
  const live = !!run && !run.finishedAt;

  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => setTick((n) => n + 1), 500);
    const lock = async () => {
      try {
        wake.current = await (navigator as unknown as { wakeLock?: { request: (t: string) => Promise<{ release: () => Promise<void> }> } }).wakeLock?.request('screen') ?? null;
      } catch {
        /* not supported */
      }
    };
    lock();
    const onVis = () => document.visibilityState === 'visible' && lock();
    document.addEventListener('visibilitychange', onVis);
    return () => {
      clearInterval(t);
      document.removeEventListener('visibilitychange', onVis);
      wake.current?.release().catch(() => {});
    };
  }, [live]);

  if (!cap) return <Empty title="Menu not found" />;
  const steps = cap.steps.filter((s) => s.phase === 'service');
  const save = (c: Capstone) => update(saveCapstone({ ...c, updatedAt: new Date().toISOString() }));
  const setRun = (r: ServiceRun | undefined) => save({ ...cap, service: r });

  // ---------- Not started ----------
  if (!run) {
    const untilReal = minutesUntilDinner(cap.dinnerTime);
    const start = (speed: number, real: boolean) => {
      announced.current = new Set();
      if (sound) beep();
      if (typeof Notification !== 'undefined' && Notification.permission === 'default') Notification.requestPermission?.().catch(() => {});
      setRun({
        startedAt: new Date().toISOString(),
        speed,
        startSim: real ? untilReal : steps[0].at,
        pausedTotalMs: 0,
        ticks: {},
        notes: ''
      });
    };
    const dayBefore = cap.steps.filter((s) => s.phase !== 'service');
    return (
      <div className="page service">
        <a className="back" href={href('capstone', cap.id)}>
          ← {cap.title}
        </a>
        <div className="kicker">Service simulation · 13.3</div>
        <h1>Run the dinner</h1>
        <p className="muted">
          A timed checklist from station set-up to breakdown ({steps.length} steps). Each step chimes when it's due. Tick it when done, and at the end you get a debrief of planned
          versus actual times.
        </p>
        <section className="card">
          <h2>Before you start</h2>
          <p className="small">Done the day-before and morning prep? ({dayBefore.length} items on the menu page.)</p>
          <label className="row small">
            <input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} /> Chime and vibrate when a step is due
          </label>
        </section>
        <div className="start-grid">
          <button className="card start-option" onClick={() => start(1, true)}>
            <strong>For real, tonight</strong>
            <span>
              Runs on the clock with the first course at {cap.dinnerTime}.{' '}
              {untilReal < steps[0].at ? `Set-up starts at ${clock(cap.dinnerTime, steps[0].at)}.` : 'You are already inside the window, so it picks up from now.'}
            </span>
          </button>
          <button className="card start-option" onClick={() => start(10, false)}>
            <strong>Rehearsal at 10× speed</strong>
            <span>Walk the whole service in about {Math.ceil((steps[steps.length - 1].at - steps[0].at) / 10)} minutes. Good for practicing the sequence.</span>
          </button>
          <button className="card start-option" onClick={() => start(60, false)}>
            <strong>Quick run-through (60×)</strong>
            <span>One minute of kitchen time per second: see the whole flow in about {Math.ceil((steps[steps.length - 1].at - steps[0].at) / 60)} minutes.</span>
          </button>
        </div>
      </div>
    );
  }

  // ---------- Running / finished ----------
  const now = simNow(run);
  const ticked = (s: ServiceStep) => s.id in run.ticks;
  const due = steps.filter((s) => s.at <= now && !ticked(s));
  const upcoming = steps.filter((s) => s.at > now && !ticked(s)).slice(0, 3);
  const done = steps.filter(ticked).length;

  if (live) {
    const fresh = due.filter((s) => !announced.current.has(s.id));
    if (fresh.length) {
      fresh.forEach((s) => announced.current.add(s.id));
      if (sound) beep();
      if (document.visibilityState !== 'visible' && typeof Notification !== 'undefined' && Notification.permission === 'granted')
        new Notification('Yes, Chef! — next step', { body: fresh[0].text, tag: 'yes-chef-service' });
    }
  }

  const tick = (s: ServiceStep) => {
    const ticks = { ...run.ticks };
    if (s.id in ticks) delete ticks[s.id];
    else ticks[s.id] = Math.round(simNow(run) * 10) / 10;
    setRun({ ...run, ticks });
  };
  const pause = () =>
    setRun(
      run.pausedAt
        ? { ...run, pausedAt: undefined, pausedTotalMs: run.pausedTotalMs + (Date.now() - Date.parse(run.pausedAt)) }
        : { ...run, pausedAt: new Date().toISOString() }
    );
  const finish = () => setRun({ ...run, pausedAt: undefined, pausedTotalMs: run.pausedTotalMs + (run.pausedAt ? Date.now() - Date.parse(run.pausedAt) : 0), finishedAt: new Date().toISOString() });

  const plates = steps.filter((s) => s.kind === 'plate');
  const debrief = plates.map((s) => {
    const c = cap.courses[s.course!];
    const actual = run.ticks[s.id];
    const delta = actual === undefined ? null : actual - s.at;
    return { s, c, actual, delta };
  });
  const graduated = !!run.finishedAt && debrief.every((d) => d.delta !== null && Math.abs(d.delta) <= 10);

  return (
    <div className="page service">
      <a className="back" href={href('capstone', cap.id)}>
        ← {cap.title}
      </a>
      <div className="service-clock">
        <div>
          <div className="kicker">{run.finishedAt ? 'Service finished' : run.pausedAt ? 'Paused' : run.speed === 1 ? 'Live service' : `Rehearsal · ${run.speed}×`}</div>
          <div className="big-clock">{clock(cap.dinnerTime, now)}</div>
          <div className="small muted">{now < 0 ? `First course in ${fmt(-now)}` : `${fmt(now)} since the first course`}</div>
        </div>
        <div className="service-progress">
          <div className="bar">
            <span style={{ width: `${(done / steps.length) * 100}%` }} />
          </div>
          <span className="small muted">
            {done}/{steps.length} steps
          </span>
        </div>
      </div>

      {!run.finishedAt && (
        <>
          <section className="card now-card" aria-live="polite">
            <div className="kicker">Now</div>
            {due.length ? (
              <ul className="due-list">
                {due.map((s) => (
                  <li key={s.id} className={now - s.at > 5 ? 'late' : ''}>
                    <button className="tick" onClick={() => tick(s)} aria-label={`Done: ${s.text}`}>
                      ✓
                    </button>
                    <div>
                      <strong>{s.text}</strong>
                      <div className="small muted">
                        due {clock(cap.dinnerTime, s.at)}
                        {s.course !== undefined && ` · ${ROLE_LABEL[cap.courses[s.course].role]}`}
                        {now - s.at > 5 && ` · ${Math.round(now - s.at)} min behind`}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : upcoming[0] ? (
              <p>
                Nothing due. Next, in <strong>{fmt(upcoming[0].at - now)}</strong>: {upcoming[0].text}
              </p>
            ) : (
              <p>Every step is done. Finish service for your debrief.</p>
            )}
          </section>

          {upcoming.length > 0 && due.length > 0 && (
            <section className="card">
              <div className="kicker">Coming up</div>
              <ul className="upcoming">
                {upcoming.map((s) => (
                  <li key={s.id}>
                    <time>{clock(cap.dinnerTime, s.at)}</time> {s.text} <span className="small muted">in {fmt(s.at - now)}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="row service-controls">
            <button className="btn" onClick={pause}>
              {run.pausedAt ? '▶ Resume' : '❚❚ Pause'}
            </button>
            <button
              className="btn primary"
              onClick={() => {
                if (done < steps.length && !confirm(`${steps.length - done} steps aren't ticked. Finish service anyway?`)) return;
                finish();
              }}
            >
              Finish service
            </button>
            <label className="small row">
              <input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} /> chime
            </label>
          </div>
        </>
      )}

      {run.finishedAt && (
        <section className={`card debrief${graduated ? ' graduated' : ''}`}>
          {graduated ? (
            <>
              <div className="grad-seal" aria-hidden>
                ✓
              </div>
              <h2>Yes, Chef! Every course went out on time.</h2>
              <p>That's the graduation standard for timing. Write your debrief, then record the 13.3 exam in the lesson.</p>
            </>
          ) : (
            <>
              <h2>Service debrief</h2>
              <p className="small">The graduation standard is every course within 10 minutes of plan. Note what ran late, fix it, and serve again.</p>
            </>
          )}
          <table className="debrief-table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Planned</th>
                <th>Actual</th>
                <th>±</th>
              </tr>
            </thead>
            <tbody>
              {debrief.map(({ s, c, actual, delta }) => (
                <tr key={s.id} className={delta === null || Math.abs(delta) > 10 ? 'late' : 'ok'}>
                  <td>
                    {ROLE_LABEL[c.role]}: {dishName(c.recipeId)}
                  </td>
                  <td>{clock(cap.dinnerTime, s.at)}</td>
                  <td>{actual === undefined ? 'not ticked' : clock(cap.dinnerTime, actual)}</td>
                  <td>{delta === null ? '—' : `${delta > 0 ? '+' : ''}${Math.round(delta)} min`}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <label className="field">
            <span className="small">Debrief notes: what was excellent, what ran late, what you'd change</span>
            <textarea className="notes" rows={5} value={run.notes} onChange={(e) => setRun({ ...run, notes: e.target.value })} />
          </label>
          <div className="row">
            <a className="btn primary" href={href('lesson', '13.3')}>
              Open lesson 13.3 (the exam)
            </a>
            <button
              className="btn"
              onClick={() => {
                if (confirm('Clear this run and start the service again?')) setRun(undefined);
              }}
            >
              Run it again
            </button>
          </div>
        </section>
      )}

      <details className="card all-steps" open={!!run.finishedAt}>
        <summary>
          <h2>All service steps</h2>
        </summary>
        <ol className="timeline-list">
          {steps.map((s) => (
            <li key={s.id} className={`k-${s.kind}${ticked(s) ? ' done' : ''}`}>
              <label>
                <input type="checkbox" checked={ticked(s)} onChange={() => tick(s)} disabled={!!run.finishedAt} />
                <time>{clock(cap.dinnerTime, s.at)}</time>
                <span>{s.text}</span>
                {ticked(s) && <span className="small muted"> ✓ {clock(cap.dinnerTime, run.ticks[s.id])}</span>}
              </label>
            </li>
          ))}
        </ol>
      </details>
    </div>
  );
}
