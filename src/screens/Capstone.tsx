import { useEffect, useRef, useState } from 'react';
import { useStore } from '../lib/store';
import { go, href } from '../lib/router';
import { buildCapstone, dishName, generateRules, repairMenu, ROLE_LABEL, type MenuInput } from '../lib/capstone';
import { generateAi, Unreachable, type AiProgress } from '../lib/ai';
import { aiEndpoints, useDevice } from '../lib/device';
import type { Capstone, CapstoneConstraints, Dietary } from '../types';

const CUISINES = ['French', 'Italian', 'Japanese', 'Mexican', 'Chinese', 'Indian', 'Southern'];
const DIETS: Dietary[] = ['vegetarian', 'pescatarian', 'gluten-free', 'dairy-free'];
const BUDGETS: [number, string][] = [[0, 'No limit'], [90, '1½ h'], [120, '2 h'], [180, '3 h'], [240, '4 h']];
const THEME_IDEAS = ['a rainy Sunday', 'autumn harvest', 'summer date night', 'Italian dinner party', 'smoky backyard BBQ', 'cozy winter celebration'];
const KEY = 'yes-chef-ui:capstone-form';

interface Form {
  mode: 'theme' | 'ingredients';
  theme: string;
  ingredients: string;
  constraints: CapstoneConstraints;
  dinnerTime: string;
}
const DEFAULT_FORM: Form = {
  mode: 'theme',
  theme: '',
  ingredients: '',
  constraints: { courses: 3, cuisine: '', timeBudget: 0, dietary: [], guests: 4 },
  dinnerTime: '19:00'
};

export const saveCapstone = (cap: Capstone) => (p: import('../types').Progress) => ({
  ...p,
  capstones: [cap, ...p.capstones.filter((c) => c.id !== cap.id)]
});

export function CapstoneHome() {
  const { progress, update } = useStore();
  const s = progress.settings;
  const device = useDevice();
  const endpoints = aiEndpoints(device);
  const aiOn = s.aiEnabled && endpoints.length > 0;
  const [f, setF] = useState<Form>(() => {
    try {
      return { ...DEFAULT_FORM, ...JSON.parse(sessionStorage.getItem(KEY) ?? '{}') };
    } catch {
      return DEFAULT_FORM;
    }
  });
  useEffect(() => sessionStorage.setItem(KEY, JSON.stringify(f)), [f]);
  const [gen, setGen] = useState<{ started: number; p: AiProgress; endpoint: string } | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [, tick] = useState(0);
  const ctrl = useRef<AbortController | null>(null);
  const switching = useRef(false);

  useEffect(() => {
    if (!gen) return;
    const t = setInterval(() => tick((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, [gen]);
  useEffect(() => () => ctrl.current?.abort(), []);

  const input = (): MenuInput => ({
    theme: f.mode === 'theme' ? f.theme : '',
    ingredients: f.mode === 'ingredients' ? f.ingredients : '',
    constraints: f.constraints,
    dinnerTime: f.dinnerTime
  });
  const ready = (f.mode === 'theme' ? f.theme : f.ingredients).trim().length > 1;
  const setC = (patch: Partial<CapstoneConstraints>) => setF({ ...f, constraints: { ...f.constraints, ...patch } });

  function instant(extraWarning?: string) {
    setErr(null);
    try {
      const inp = input();
      const g = generateRules(inp, progress);
      const cap = buildCapstone(inp, g.title, g.courses, extraWarning ? [extraWarning, ...g.warnings] : g.warnings, 'rules');
      update(saveCapstone(cap));
      go('capstone', cap.id);
    } catch (e) {
      setErr((e as Error).message);
    }
  }

  async function ai() {
    setErr(null);
    const inp = input();
    ctrl.current = new AbortController();
    const started = Date.now();
    setGen({ started, endpoint: endpoints[0], p: { phase: 'connecting', thinkingChars: 0, tail: '' } });
    try {
      // Try this device's addresses in order; only "couldn't connect" moves on to the next one.
      let out: Awaited<ReturnType<typeof generateAi>> | null = null;
      const misses: string[] = [];
      for (const endpoint of endpoints) {
        setGen({ started, endpoint, p: { phase: 'connecting', thinkingChars: 0, tail: '' } });
        try {
          out = await generateAi(inp, s.equipment, { endpoint, model: s.aiModel }, ctrl.current.signal, (p) => setGen((g) => (g ? { ...g, p } : g)));
          break;
        } catch (e) {
          if (!(e instanceof Unreachable)) throw e;
          misses.push(e.message);
        }
      }
      if (!out) throw new Error(misses.length > 1 ? `none of this device’s Ollama addresses answered. ${misses[misses.length - 1]}` : misses[0]);
      const fixed = repairMenu(out.courses, inp, progress);
      const title = out.title || generateRules(inp, progress, 1).title;
      const cap = buildCapstone(inp, title, fixed.courses, fixed.warnings, 'ai', s.aiModel);
      setGen(null);
      update(saveCapstone(cap));
      go('capstone', cap.id);
    } catch (e) {
      setGen(null);
      if (switching.current) {
        switching.current = false;
        instant();
        return;
      }
      if ((e as Error).name === 'AbortError') return;
      instant(`DeepSeek R1 wasn’t available (${(e as Error).message}) — this is the instant rule-based menu instead.`);
    }
  }

  const elapsed = gen ? Math.floor((Date.now() - gen.started) / 1000) : 0;
  const menus = progress.capstones.filter((c) => !c.deleted);

  return (
    <div className="page capstone">
      <div className="kicker">The capstone dinner</div>
      <h1>Plan your graduation dinner</h1>
      <p className="muted">
        Give it a theme or what's in your fridge. You'll get a 3–4 course menu built from the course's recipes, with a note on why each course is there, mise
        en place, a technique checklist and a service timeline. Lessons 13.1–13.3 explain how to judge and run it.
      </p>

      <section className="card builder">
        <div className="seg" role="radiogroup" aria-label="Start from">
          <button role="radio" aria-checked={f.mode === 'theme'} className={f.mode === 'theme' ? 'on' : ''} onClick={() => setF({ ...f, mode: 'theme' })}>
            A theme
          </button>
          <button role="radio" aria-checked={f.mode === 'ingredients'} className={f.mode === 'ingredients' ? 'on' : ''} onClick={() => setF({ ...f, mode: 'ingredients' })}>
            Ingredients I have
          </button>
        </div>
        {f.mode === 'theme' ? (
          <>
            <input className="big-input" placeholder="e.g. a rainy Sunday" value={f.theme} onChange={(e) => setF({ ...f, theme: e.target.value })} aria-label="Theme" />
            <div className="chip-row">
              {THEME_IDEAS.map((t) => (
                <button key={t} className="fchip" onClick={() => setF({ ...f, theme: t })}>
                  {t}
                </button>
              ))}
            </div>
          </>
        ) : (
          <textarea
            className="big-input"
            rows={3}
            placeholder="e.g. a whole chicken, root vegetables, apples"
            value={f.ingredients}
            onChange={(e) => setF({ ...f, ingredients: e.target.value })}
            aria-label="Ingredients, separated by commas"
          />
        )}

        <details className="constraints" open>
          <summary>Constraints (optional)</summary>
          <div className="cgrid">
            <label>
              <span>Courses</span>
              <div className="seg" role="radiogroup" aria-label="Courses">
                {([3, 4] as const).map((n) => (
                  <button key={n} role="radio" aria-checked={f.constraints.courses === n} className={f.constraints.courses === n ? 'on' : ''} onClick={() => setC({ courses: n })}>
                    {n} courses
                  </button>
                ))}
              </div>
            </label>
            <label>
              <span>Cuisine focus</span>
              <select value={f.constraints.cuisine} onChange={(e) => setC({ cuisine: e.target.value })}>
                <option value="">Any</option>
                {CUISINES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Hands-on time on the day</span>
              <select value={f.constraints.timeBudget} onChange={(e) => setC({ timeBudget: Number(e.target.value) })}>
                {BUDGETS.map(([v, t]) => (
                  <option key={v} value={v}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Guests</span>
              <input type="number" min={1} max={20} value={f.constraints.guests} onChange={(e) => setC({ guests: Math.max(1, Math.min(20, Number(e.target.value) || 1)) })} />
            </label>
            <label>
              <span>First course at</span>
              <input type="time" value={f.dinnerTime} onChange={(e) => setF({ ...f, dinnerTime: e.target.value || '19:00' })} />
            </label>
          </div>
          <div className="fgroup">
            <h3>Dietary</h3>
            <div className="chip-row">
              {DIETS.map((d) => (
                <button
                  key={d}
                  className={`fchip${f.constraints.dietary.includes(d) ? ' on' : ''}`}
                  aria-pressed={f.constraints.dietary.includes(d)}
                  onClick={() => setC({ dietary: f.constraints.dietary.includes(d) ? f.constraints.dietary.filter((x) => x !== d) : [...f.constraints.dietary, d] })}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </details>

        {gen ? (
          <div className="generating" role="status" aria-live="polite">
            <div className="spinner" aria-hidden />
            <div>
              <strong>
                Generating with DeepSeek R1… {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, '0')}
              </strong>
              <p className="small muted">
                {gen.p.phase === 'connecting'
                  ? `Connecting to ${gen.endpoint}… (loading a 32B model can take a minute the first time)`
                  : gen.p.phase === 'thinking'
                    ? `Thinking… ${gen.p.thinkingChars.toLocaleString()} characters of reasoning so far`
                    : 'Writing the menu…'}
              </p>
              {gen.p.tail && <p className="think-tail">…{gen.p.tail}</p>}
              <div className="row">
                <button
                  className="btn primary small"
                  onClick={() => {
                    switching.current = true;
                    ctrl.current?.abort();
                  }}
                >
                  Use the instant menu instead
                </button>
                <button className="btn ghost small" onClick={() => ctrl.current?.abort()}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="row gen-buttons">
            {aiOn && (
              <button className="btn primary" disabled={!ready} onClick={ai}>
                ✦ Generate with DeepSeek R1
              </button>
            )}
            <button className={`btn${aiOn ? '' : ' primary'}`} disabled={!ready} onClick={() => instant()}>
              ⚡ Instant menu{aiOn ? ' (rule-based)' : ''}
            </button>
          </div>
        )}
        <p className="small muted">
          {aiOn ? (
            <>
              DeepSeek R1 runs on your own computer through Ollama ({endpoints.join(', then ')}). It's slower but more creative. The instant menu works anywhere, offline included.{' '}
              <a href={href('settings')}>AI settings</a>
            </>
          ) : s.aiEnabled ? (
            <>
              No Ollama address is set on this device yet, so you'll get the instant menu. Add one in <a href={href('settings')}>Settings → Capstone AI</a> to use DeepSeek R1.
            </>
          ) : (
            <>
              AI menus are off. Turn them on in <a href={href('settings')}>Settings</a> to use DeepSeek R1.
            </>
          )}
        </p>
        {err && <p className="error small">{err}</p>}
      </section>

      {menus.length > 0 && (
        <section>
          <h2>Your menus</h2>
          <ul className="menu-list">
            {menus.map((m) => (
              <li key={m.id}>
                <a className="card menu-card" href={href('capstone', m.id)}>
                  <div className="meta">
                    <span className={`tag engine-${m.engine}`}>{m.engine === 'ai' ? '✦ DeepSeek R1' : '⚡ Instant'}</span>
                    <span>{new Date(m.createdAt).toLocaleDateString()}</span>
                    {m.service?.finishedAt ? <span className="tag status-done">Served</span> : m.service ? <span className="tag status-in_progress">Service in progress</span> : null}
                  </div>
                  <h3>{m.title}</h3>
                  <p className="small muted">{m.courses.map((c) => `${ROLE_LABEL[c.role]}: ${dishName(c.recipeId)}`).join(' · ')}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
