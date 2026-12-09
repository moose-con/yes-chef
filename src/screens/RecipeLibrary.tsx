import { useEffect, useMemo, useState } from 'react';
import { RECIPES } from '../content/recipes';
import { LESSONS } from '../content/curriculum';
import { href } from '../lib/router';
import { matchesAll, tokens } from '../lib/text';
import { useStore } from '../lib/store';
import { mastery } from '../lib/progress';
import { Highlight } from '../components/Highlight';
import { SkillChip, minutes } from '../components/ui';
import type { Recipe } from '../types';

const SEASONS = ['spring', 'summer', 'autumn', 'winter'];
const DIFFICULTY: Recipe['difficulty'][] = ['easy', 'medium', 'hard'];
const TIMES: [string, string, (m: number) => boolean][] = [
  ['30', '≤ 30 min', (m) => m <= 30],
  ['60', '≤ 1 h', (m) => m <= 60],
  ['120', '≤ 2 h', (m) => m <= 120],
  ['long', '2 h +', (m) => m > 120]
];

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const ALL_TECHNIQUES = [...new Set(RECIPES.flatMap((r) => r.techniques.map((t) => t.toLowerCase())))].sort();
const ALL_CUISINES = [...new Set(RECIPES.map((r) => r.cuisine))].sort();
const LESSON_OF = (id: string) => LESSONS.find((l) => l.recipeIds.includes(id));

interface Filters {
  q: string;
  technique: string;
  cuisine: string[];
  season: string[];
  difficulty: string[];
  time: string;
}
const EMPTY: Filters = { q: '', technique: '', cuisine: [], season: [], difficulty: [], time: '' };
const KEY = 'yes-chef-ui:recipe-filters'; // session only: survives opening a recipe and coming back

/** Pure filter, exported for tests. Within a group, choices are OR; across groups, AND. */
export function filterRecipes(f: Filters): Recipe[] {
  const toks = tokens(f.q);
  const time = TIMES.find(([k]) => k === f.time)?.[2];
  return RECIPES.filter(
    (r) =>
      (!toks.length || matchesAll([r.name, ...r.ingredients].join(' • '), toks)) &&
      (!f.technique || r.techniques.some((t) => t.toLowerCase() === f.technique)) &&
      (!f.cuisine.length || f.cuisine.includes(r.cuisine)) &&
      (!f.season.length || r.season.some((s) => f.season.includes(s))) &&
      (!f.difficulty.length || f.difficulty.includes(r.difficulty)) &&
      (!time || time(r.timeMinutes))
  );
}

export function RecipeLibrary() {
  const { progress } = useStore();
  const [f, setF] = useState<Filters>(() => {
    try {
      return { ...EMPTY, ...JSON.parse(sessionStorage.getItem(KEY) ?? '{}') };
    } catch {
      return EMPTY;
    }
  });
  const [open, setOpen] = useState(false);
  useEffect(() => sessionStorage.setItem(KEY, JSON.stringify(f)), [f]);

  const results = useMemo(() => filterRecipes(f), [f]);
  const toks = tokens(f.q);
  const toggle = (key: 'cuisine' | 'season' | 'difficulty', v: string) =>
    setF((x) => ({ ...x, [key]: x[key].includes(v) ? x[key].filter((y) => y !== v) : [...x[key], v] }));
  const activeCount = (f.technique ? 1 : 0) + f.cuisine.length + f.season.length + f.difficulty.length + (f.time ? 1 : 0);

  const chips = (key: 'cuisine' | 'season' | 'difficulty', values: string[]) => (
    <div className="chip-row" role="group" aria-label={cap(key)}>
      {values.map((v) => (
        <button key={v} className={`fchip${f[key].includes(v) ? ' on' : ''}`} aria-pressed={f[key].includes(v)} onClick={() => toggle(key, v)}>
          {cap(v)}
        </button>
      ))}
    </div>
  );

  return (
    <div className="page library">
      <div className="kicker">Recipe library</div>
      <h1>Demonstration recipes</h1>
      <p className="muted small">Every recipe proves a skill from the course. (The Pit Book and Di’s pie recipes live in their own books, not here.)</p>

      <div className="search-box">
        <input
          type="search"
          placeholder="Search by name or ingredient (e.g. shallot, salmon)"
          value={f.q}
          onChange={(e) => setF({ ...f, q: e.target.value })}
          aria-label="Search recipes by name or ingredient"
        />
      </div>

      <button className="btn filter-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        Filters{activeCount ? ` (${activeCount})` : ''} {open ? '▴' : '▾'}
      </button>

      <div className={`filters card${open ? ' open' : ''}`}>
        <div className="fgroup">
          <h3>Technique</h3>
          <select value={f.technique} onChange={(e) => setF({ ...f, technique: e.target.value })} aria-label="Technique">
            <option value="">Any technique</option>
            {ALL_TECHNIQUES.map((t) => (
              <option key={t} value={t}>
                {cap(t)}
              </option>
            ))}
          </select>
        </div>
        <div className="fgroup">
          <h3>Cuisine</h3>
          {chips('cuisine', ALL_CUISINES)}
        </div>
        <div className="fgroup">
          <h3>Season</h3>
          {chips('season', SEASONS)}
        </div>
        <div className="fgroup">
          <h3>Difficulty</h3>
          {chips('difficulty', DIFFICULTY)}
        </div>
        <div className="fgroup">
          <h3>Time</h3>
          <div className="chip-row" role="radiogroup" aria-label="Time">
            {TIMES.map(([k, label]) => (
              <button key={k} role="radio" aria-checked={f.time === k} className={`fchip${f.time === k ? ' on' : ''}`} onClick={() => setF({ ...f, time: f.time === k ? '' : k })}>
                {label}
              </button>
            ))}
          </div>
        </div>
        {(activeCount > 0 || f.q) && (
          <button className="btn ghost small" onClick={() => setF(EMPTY)}>
            Clear all
          </button>
        )}
      </div>

      <p className="small muted result-count" aria-live="polite">
        {results.length === RECIPES.length ? `All ${RECIPES.length} recipes` : `${results.length} of ${RECIPES.length} recipes`}
      </p>

      {results.length === 0 ? (
        <div className="card empty">
          <p>No recipes match. Try removing a filter.</p>
          <button className="btn" onClick={() => setF(EMPTY)}>
            Clear all
          </button>
        </div>
      ) : (
        <ul className="recipe-grid-list">
          {results.map((r) => {
            const lesson = LESSON_OF(r.id);
            const ingHit = toks.length ? r.ingredients.find((i) => matchesAll(i, toks.filter((t) => !matchesAll(r.name, [t])))) : undefined;
            return (
              <li key={r.id}>
                <a className="card recipe-card" href={href('recipe', r.id)}>
                  <h2>
                    <Highlight text={r.name} toks={toks} />
                  </h2>
                  <div className="meta">
                    <span className="tag">{r.cuisine}</span>
                    <span className={`tag diff-${r.difficulty}`}>{r.difficulty}</span>
                    <span>⏱ {minutes(r.timeMinutes)}</span>
                    {r.protein && <span className="tag">{r.protein}</span>}
                  </div>
                  {ingHit && (
                    <p className="small muted">
                      <Highlight text={ingHit} toks={toks} />
                    </p>
                  )}
                  <p className="small muted">
                    {r.techniques.join(' · ')} · {r.season.length === 4 ? 'all year' : r.season.join(', ')}
                  </p>
                  <div className="chips">
                    {r.provesSkillIds.map((s) => (
                      <SkillChip key={s} id={s} mastery={mastery(progress, s)} />
                    ))}
                  </div>
                  {lesson && (
                    <p className="small from-lesson">
                      From lesson {lesson.number} {lesson.title}
                    </p>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
