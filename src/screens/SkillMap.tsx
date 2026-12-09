import { useState } from 'react';
import { useStore } from '../lib/store';
import { lessonProgress, lockState, mastery } from '../lib/progress';
import { href } from '../lib/router';
import { MODULES } from '../content/curriculum';
import { SKILLS, SKILL_BY_ID } from '../content/skills';
import { provenBy, taughtBy, unlocks } from '../lib/skills';
import { Empty, ProgressRing, StatusTag, minutes } from '../components/ui';
import type { Mastery, Progress } from '../types';

const LABEL: Record<Mastery, string> = { not_started: 'Not started', practicing: 'Practicing', mastered: 'Mastered' };
const fmt = (iso?: string) => (iso ? new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '');

function skillDate(p: Progress, id: string): string {
  const s = p.perSkill[id];
  if (!s) return '';
  if (s.mastery === 'mastered') return `Mastered ${fmt(s.masteredAt ?? s.updatedAt)}`;
  if (s.mastery === 'practicing') return `Practicing since ${fmt(s.updatedAt)}`;
  return '';
}

type Filter = 'all' | Mastery;

export function SkillMap() {
  const { progress } = useStore();
  const [filter, setFilter] = useState<Filter>('all');
  const counts = { mastered: 0, practicing: 0, not_started: 0 } as Record<Mastery, number>;
  for (const s of SKILLS) counts[mastery(progress, s.id)]++;
  const total = SKILLS.length;

  return (
    <div className="page passport">
      <div className="kicker">Chef’s passport</div>
      <h1>Your skill map</h1>
      <div className="passport-head">
        <ProgressRing pct={counts.mastered / total} label={`${counts.mastered}`} sub={`of ${total} mastered`} />
        <div className="legend">
          <p className="small muted">Each skill earns a stamp. Starting a lesson moves its skills to <em>Practicing</em>, and passing its exam stamps them <em>Mastered</em> with the date.</p>
          <div className="seg wrap" role="radiogroup" aria-label="Show skills">
            {(
              [
                ['all', `All ${total}`],
                ['mastered', `Mastered ${counts.mastered}`],
                ['practicing', `Practicing ${counts.practicing}`],
                ['not_started', `Not started ${counts.not_started}`]
              ] as [Filter, string][]
            ).map(([k, t]) => (
              <button key={k} role="radio" aria-checked={filter === k} className={filter === k ? 'on' : ''} onClick={() => setFilter(k)}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ol className="skill-tree">
        {MODULES.map((m) => {
          const skills = SKILLS.filter((s) => s.moduleId === m.id);
          const shown = skills.filter((s) => filter === 'all' || mastery(progress, s.id) === filter);
          const done = skills.filter((s) => mastery(progress, s.id) === 'mastered').length;
          const state = done === skills.length ? 'mastered' : skills.some((s) => mastery(progress, s.id) !== 'not_started') ? 'practicing' : 'not_started';
          if (!shown.length) return null;
          return (
            <li key={m.id} className={`tree-module node-${state}`}>
              <div className="tree-node" aria-hidden>{m.number}</div>
              <div className="tree-body">
                <div className="tree-head">
                  <a href={href('module', m.id)}>
                    <h2>{m.title}</h2>
                  </a>
                  <span className="small muted">
                    {done}/{skills.length} mastered
                  </span>
                </div>
                <div className="stamps">
                  {shown.map((s) => {
                    const ms = mastery(progress, s.id);
                    return (
                      <a key={s.id} className={`stamp stamp-${ms}`} href={href('skill', s.id)} aria-label={`${s.name}: ${LABEL[ms]}`}>
                        <span className="stamp-seal" aria-hidden>
                          {ms === 'mastered' ? '✓' : ms === 'practicing' ? '◐' : ''}
                        </span>
                        <span className="stamp-name">{s.name}</span>
                        <span className="stamp-date">{skillDate(progress, s.id) || LABEL[ms]}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function SkillView({ id }: { id: string }) {
  const { progress } = useStore();
  const skill = SKILL_BY_ID[id];
  if (!skill) return <Empty title="Skill not found" />;
  const ms = mastery(progress, id);
  const teach = taughtBy(id);
  const opens = unlocks(id);
  const recipes = provenBy(id);

  return (
    <div className="page skill-view">
      <a className="back" href={href('skills')}>
        ← Chef’s passport
      </a>
      <div className="kicker">Skill · Module {skill.moduleId.slice(1)}</div>
      <h1>{skill.name}</h1>
      <div className={`stamp stamp-${ms} big`}>
        <span className="stamp-seal" aria-hidden>
          {ms === 'mastered' ? '✓' : ms === 'practicing' ? '◐' : ''}
        </span>
        <span className="stamp-name">{LABEL[ms]}</span>
        <span className="stamp-date">{skillDate(progress, id) || 'Start the lesson below to begin'}</span>
      </div>

      <section className="card">
        <h2>Learn it</h2>
        {teach.map((l) => {
          const lp = lessonProgress(progress, l.id);
          const locked = lockState(progress, l).locked;
          return (
            <a key={l.id} className="row-link" href={href('lesson', l.id)}>
              <span>
                <span className="lesson-num">{l.number}</span> {l.title} {locked && <span className="lock small">🔒</span>}
              </span>
              <span className="meta">
                <StatusTag status={lp.status} /> <span>{minutes(l.estMinutes)}</span>
              </span>
            </a>
          );
        })}
        <p className="small muted">The exam (“skill check”) in this lesson is the gate: pass it to stamp this skill Mastered.</p>
      </section>

      {opens.length > 0 && (
        <section className="card">
          <h2>What it unlocks</h2>
          <p className="small muted">On the guided path, these lessons open once this skill is at least Practicing.</p>
          {opens.map((l) => (
            <a key={l.id} className="row-link" href={href('lesson', l.id)}>
              <span>
                <span className="lesson-num">{l.number}</span> {l.title}
              </span>
              <span className="small muted">
                also needs: {l.prereqSkillIds.filter((s) => s !== id).map((s) => SKILL_BY_ID[s]?.name).join(', ') || 'nothing else'}
              </span>
            </a>
          ))}
        </section>
      )}

      {recipes.length > 0 && (
        <section className="card">
          <h2>Recipes that prove it</h2>
          {recipes.map((r) => (
            <a key={r.id} className="row-link" href={href('recipe', r.id)}>
              <span>{r.name}</span>
              <span className="small muted">
                {r.cuisine} · {minutes(r.timeMinutes)}
              </span>
            </a>
          ))}
        </section>
      )}
    </div>
  );
}
