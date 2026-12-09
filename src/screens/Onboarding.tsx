import { useState } from 'react';
import { useStore } from '../lib/store';
import { EQUIPMENT } from '../content/equipment';
import { GOAL_OPTIONS } from '../lib/defaults';
import { courseStats, nextLesson, withSettings } from '../lib/progress';
import { go, href } from '../lib/router';
import type { Settings, SkillLevel } from '../types';

const LEVELS: { id: SkillLevel; title: string; body: string }[] = [
  { id: 'beginner', title: 'Beginner', body: 'I follow recipes closely. Knife work and heat control are still new.' },
  { id: 'intermediate', title: 'Intermediate', body: 'I cook confidently from recipes and have a few specialties. I want pro technique and the “why”.' },
  { id: 'advanced', title: 'Advanced', body: 'I cook without recipes and know the French basics. I want depth, polish and new cuisines.' }
];

const PLACEMENT: Record<SkillLevel, string> = {
  beginner: 'You start at 1.1 and every lesson opens in order.',
  intermediate: 'You start at 1.1, but all of Module 1 is open. Test out of anything you already know by taking its exam.',
  advanced: 'Modules 1–2 are open. Test out of anything you already know by taking its exam.'
};

export function Onboarding() {
  const { progress, update } = useStore();
  const [draft, setDraft] = useState<Settings>(progress.settings);
  const [step, setStep] = useState(0);
  const set = (patch: Partial<Settings>) => setDraft((d) => ({ ...d, ...patch }));
  const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const preview = { ...progress, settings: { ...draft, onboarded: true } };
  const stats = courseStats(preview);
  const start = nextLesson(preview);

  const steps = [
    {
      title: 'Where are you starting from?',
      body: (
        <div className="choice-list">
          {LEVELS.map((l) => (
            <button key={l.id} className={`choice${draft.skillLevel === l.id ? ' on' : ''}`} aria-pressed={draft.skillLevel === l.id} onClick={() => set({ skillLevel: l.id })}>
              <strong>{l.title}</strong>
              <span>{l.body}</span>
            </button>
          ))}
        </div>
      )
    },
    {
      title: 'What’s in your kitchen?',
      body: (
        <>
          <p className="muted small">Lessons that need gear you don’t have are flagged. Optional ones (like sous-vide) never block your path.</p>
          <div className="check-grid">
            {EQUIPMENT.map((e) => (
              <label key={e.id} className="check-pill">
                <input type="checkbox" checked={draft.equipment.includes(e.id)} onChange={() => set({ equipment: toggle(draft.equipment, e.id) })} />
                <span>{e.name}</span>
              </label>
            ))}
          </div>
        </>
      )
    },
    {
      title: 'How much time per session?',
      body: (
        <>
          <div className="seg wrap" role="radiogroup" aria-label="Minutes per session">
            {[20, 30, 45, 60, 90, 120].map((m) => (
              <button key={m} role="radio" aria-checked={draft.timePerSession === m} className={draft.timePerSession === m ? 'on' : ''} onClick={() => set({ timePerSession: m })}>
                {m} min
              </button>
            ))}
          </div>
          <h3>Sessions per week</h3>
          <div className="seg wrap" role="radiogroup" aria-label="Sessions per week">
            {[1, 2, 3, 4, 5, 7].map((n) => (
              <button key={n} role="radio" aria-checked={draft.sessionsPerWeek === n} className={draft.sessionsPerWeek === n ? 'on' : ''} onClick={() => set({ sessionsPerWeek: n })}>
                {n}×
              </button>
            ))}
          </div>
          <p className="muted small">At this pace: about {stats.weeksLeft} weeks to your graduation dinner. Long lessons like stocks and breads span sessions.</p>
        </>
      )
    },
    {
      title: 'What do you want from this?',
      body: (
        <div className="check-grid">
          {GOAL_OPTIONS.map((g) => (
            <label key={g} className="check-pill">
              <input type="checkbox" checked={draft.goals.includes(g)} onChange={() => set({ goals: toggle(draft.goals, g) })} />
              <span>{g}</span>
            </label>
          ))}
        </div>
      )
    },
    {
      title: 'Your starting point',
      body: (
        <div className="card summary">
          <p>
            <strong>{PLACEMENT[draft.skillLevel]}</strong>
          </p>
          {start && (
            <p>
              First up: <strong>{start.number} {start.title}</strong>
            </p>
          )}
          <p className="muted small">
            {draft.sessionsPerWeek} × {draft.timePerSession} min a week · about {stats.weeksLeft} weeks · {draft.equipment.length} pieces of kit. You can change any of this later in Settings.
          </p>
          <label className="name-field">
            <span className="small">What should the kitchen call you?</span>
            <input value={draft.name} onChange={(e) => set({ name: e.target.value })} />
          </label>
        </div>
      )
    }
  ];

  const last = step === steps.length - 1;
  const finish = () => {
    update((p) => withSettings(p, { ...draft, onboarded: true }));
    go('');
  };

  return (
    <div className="page onboarding">
      <div className="brand-mark big" aria-hidden>
        Yes, Chef!
      </div>
      <div className="steps-dots" aria-label={`Step ${step + 1} of ${steps.length}`}>
        {steps.map((_, i) => (
          <span key={i} className={i <= step ? 'on' : ''} />
        ))}
      </div>
      {step === 0 && (
        <a className="card sync-invite" href={href('sync')}>
          <strong>Already using Yes, Chef! on another device?</strong>
          <span>Connect sync to bring your progress here and skip setup →</span>
        </a>
      )}
      <h1>{steps[step].title}</h1>
      {steps[step].body}
      <div className="pager">
        {step > 0 ? (
          <button className="btn" onClick={() => setStep(step - 1)}>
            ← Back
          </button>
        ) : (
          <span />
        )}
        <button className="btn primary" onClick={() => (last ? finish() : setStep(step + 1))}>
          {last ? 'Yes, Chef! Let’s cook →' : 'Next →'}
        </button>
      </div>
    </div>
  );
}
