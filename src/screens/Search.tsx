import { useEffect, useMemo, useRef, useState } from 'react';
import { LESSONS } from '../content/curriculum';
import { RECIPES } from '../content/recipes';
import { SKILLS, SKILL_BY_ID } from '../content/skills';
import { href } from '../lib/router';
import { matchesAll, norm, snippet, tokens } from '../lib/text';
import { useStore } from '../lib/store';
import { lessonProgress, mastery } from '../lib/progress';
import { Highlight } from '../components/Highlight';
import { StatusTag } from '../components/ui';

// One index built once at load: everything is baked in, so search is instant and offline.
const lessonBody = (l: (typeof LESSONS)[number]) =>
  [
    l.why,
    ...l.concept,
    ...l.technique.flatMap((t) => [t.heading ?? '', ...t.steps]),
    ...l.proTips,
    ...l.commonMistakes.flatMap((m) => [m.mistake, m.fix]),
    l.drill,
    l.skillCheck.standard,
    ...l.checklist,
    l.demo ?? ''
  ].join(' \n ');

const INDEX = {
  lessons: LESSONS.map((l) => ({ l, title: `${l.number} ${l.title}`, body: lessonBody(l), normBody: norm(lessonBody(l)) })),
  skills: SKILLS.map((s) => ({ s, text: s.name })),
  recipes: RECIPES.map((r) => ({ r, text: [r.name, r.cuisine, ...r.techniques, ...r.ingredients, r.protein ?? '', ...(r.vegetable ?? [])].join(' • ') }))
};

const count = (hay: string, t: string) => {
  let n = 0;
  for (let i = hay.indexOf(t); i >= 0 && n < 8; i = hay.indexOf(t, i + t.length)) n++;
  return n;
};

/** Per word: title 6, a skill the lesson teaches 4, objective 2, plus how often it appears in the lesson (capped). */
function lessonScore(x: (typeof INDEX.lessons)[number], toks: string[]): number {
  const skillNames = x.l.skillIds.map((id) => SKILL_BY_ID[id]?.name ?? '').join(' ');
  return toks.reduce(
    (sum, t) =>
      sum +
      (matchesAll(x.title, [t]) ? 6 : 0) +
      (matchesAll(skillNames, [t]) ? 4 : 0) +
      (matchesAll(x.l.objective, [t]) ? 2 : 0) +
      count(x.normBody, t) * 0.5,
    0
  );
}

/** Pure search, exported for tests. */
export function search(q: string) {
  const toks = tokens(q);
  if (!toks.length) return { toks, lessons: [], skills: [], recipes: [] };
  const lessons = INDEX.lessons
    .filter((x) => matchesAll(`${x.title} ${x.l.objective} ${x.body}`, toks))
    .map((x) => ({ ...x, score: lessonScore(x, toks) }))
    .sort((a, b) => b.score - a.score);
  const skills = INDEX.skills.filter((x) => matchesAll(x.text, toks));
  const recipes = INDEX.recipes
    .filter((x) => matchesAll(x.text, toks))
    .sort((a, b) => Number(matchesAll(b.r.name, toks)) - Number(matchesAll(a.r.name, toks)));
  return { toks, lessons, skills, recipes };
}

const KEY = 'yes-chef-ui:search';
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;
const SUGGEST = ['emulsion', 'shallot', 'braise', 'nappé', 'salmon', 'knife', 'dashi', 'carryover'];

export function Search() {
  const { progress } = useStore();
  const [q, setQ] = useState(() => sessionStorage.getItem(KEY) ?? '');
  const [showAll, setShowAll] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => sessionStorage.setItem(KEY, q), [q]);
  useEffect(() => {
    if (window.matchMedia('(min-width: 900px)').matches) input.current?.focus();
  }, []);

  const res = useMemo(() => search(q), [q]);
  const total = res.lessons.length + res.skills.length + res.recipes.length;
  const lessonsShown = showAll ? res.lessons : res.lessons.slice(0, 12);

  return (
    <div className="page search-page">
      <div className="kicker">Search</div>
      <h1>Find anything</h1>
      <div className="search-box">
        <input
          ref={input}
          type="search"
          placeholder="Lessons, skills, recipes, ingredients…"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setShowAll(false);
          }}
          aria-label="Search lessons, skills and recipes"
        />
      </div>

      {!res.toks.length ? (
        <div className="card">
          <p className="small muted">Try:</p>
          <div className="chip-row">
            {SUGGEST.map((s) => (
              <button key={s} className="fchip" onClick={() => setQ(s)}>
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : total === 0 ? (
        <div className="card empty">
          <p>Nothing matches “{q}”. Try fewer words, or a different spelling.</p>
        </div>
      ) : (
        <>
          <p className="small muted" aria-live="polite">
            {plural(res.lessons.length, 'lesson')} · {plural(res.skills.length, 'skill')} · {plural(res.recipes.length, 'recipe')}
          </p>

          {res.skills.length > 0 && (
            <section className="result-group">
              <h2>Skills</h2>
              <div className="stamps compact">
                {res.skills.map(({ s }) => {
                  const ms = mastery(progress, s.id);
                  return (
                    <a key={s.id} className={`stamp stamp-${ms}`} href={href('skill', s.id)}>
                      <span className="stamp-seal" aria-hidden>
                        {ms === 'mastered' ? '✓' : ms === 'practicing' ? '◐' : ''}
                      </span>
                      <span className="stamp-name">
                        <Highlight text={s.name} toks={res.toks} />
                      </span>
                      <span className="stamp-date">Module {s.moduleId.slice(1)}</span>
                    </a>
                  );
                })}
              </div>
            </section>
          )}

          {res.lessons.length > 0 && (
            <section className="result-group">
              <h2>Lessons</h2>
              <ul className="results">
                {lessonsShown.map(({ l, body }) => (
                  <li key={l.id}>
                    <a className="card result" href={href('lesson', l.id)}>
                      <div className="result-title">
                        <span className="lesson-num">{l.number}</span> <Highlight text={l.title} toks={res.toks} />
                        <StatusTag status={lessonProgress(progress, l.id).status} />
                      </div>
                      <p className="small muted">
                        <Highlight
                          text={matchesAll(`${l.title} ${l.objective}`, res.toks) ? l.objective : snippet(body.replace(/\s*\n\s*/g, ' '), res.toks)}
                          toks={res.toks}
                        />
                      </p>
                    </a>
                  </li>
                ))}
              </ul>
              {res.lessons.length > lessonsShown.length && (
                <button className="btn small" onClick={() => setShowAll(true)}>
                  Show all {res.lessons.length} lessons
                </button>
              )}
            </section>
          )}

          {res.recipes.length > 0 && (
            <section className="result-group">
              <h2>Recipes</h2>
              <ul className="results">
                {res.recipes.map(({ r, text }) => (
                  <li key={r.id}>
                    <a className="card result" href={href('recipe', r.id)}>
                      <div className="result-title">
                        <Highlight text={r.name} toks={res.toks} />
                      </div>
                      <p className="small muted">
                        <Highlight text={matchesAll(r.name, res.toks) ? `${r.cuisine} · ${r.techniques.join(', ')}` : snippet(text, res.toks, 110)} toks={res.toks} />
                      </p>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </div>
  );
}
