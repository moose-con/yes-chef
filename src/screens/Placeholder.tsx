import { href } from '../lib/router';

const COPY: Record<string, { title: string; phase: number; body: string }> = {
  skills: {
    title: 'Chef’s passport',
    phase: 3,
    body: 'The full skill map, with every skill grouped by module, its mastery state and the date you earned it. Your mastery is already being recorded as you work through lessons.'
  },
  recipes: {
    title: 'Recipe library',
    phase: 3,
    body: 'Browse, filter (technique, cuisine, season, difficulty, time) and search every demonstration recipe. Module 1’s recipes are already linked from their lessons.'
  },
  search: {
    title: 'Search',
    phase: 3,
    body: 'Search across lessons, skills and recipes.'
  },
  capstone: {
    title: 'The capstone dinner',
    phase: 4,
    body: 'Enter a theme or a list of ingredients and get a 3–4 course menu with mise en place, technique checklists and a service plan. It uses your local DeepSeek R1 model, with an instant rule-based fallback, and includes a timed “run the dinner” service simulation.'
  }
};

export function Placeholder({ which }: { which: string }) {
  const c = COPY[which] ?? { title: 'Coming soon', phase: 2, body: '' };
  return (
    <div className="page">
      <div className="kicker">Arrives in Phase {c.phase}</div>
      <h1>{c.title}</h1>
      <div className="card">
        <p>{c.body}</p>
        <a className="btn" href={href('course')}>
          Back to the course
        </a>
      </div>
    </div>
  );
}
