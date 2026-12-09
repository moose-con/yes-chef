import { RECIPE_BY_ID } from '../content/recipes';
import { LESSONS } from '../content/curriculum';
import { href } from '../lib/router';
import { Empty, SkillChip, minutes } from '../components/ui';
import { useStore } from '../lib/store';
import { mastery } from '../lib/progress';
import { SKILL_BY_ID } from '../content/skills';

export function RecipeView({ id }: { id: string }) {
  const { progress } = useStore();
  const r = RECIPE_BY_ID[id];
  if (!r) return <Empty title="Recipe not found" />;
  const usedIn = LESSONS.filter((l) => l.recipeIds.includes(id));
  return (
    <div className="page recipe">
      {usedIn[0] ? (
        <a className="back" href={href('lesson', usedIn[0].id)}>
          ← {usedIn[0].number} {usedIn[0].title}
        </a>
      ) : (
        <a className="back" href={href('recipes')}>← Recipes</a>
      )}
      <div className="kicker">Demonstration recipe</div>
      <h1>{r.name}</h1>
      <div className="meta">
        <span className="tag">{r.cuisine}</span>
        <span className="tag">{r.difficulty}</span>
        <span>⏱ {minutes(r.timeMinutes)}</span>
        {r.yield && <span>· {r.yield}</span>}
      </div>
      <div className="chips">
        {r.provesSkillIds.map((s) => (
          <SkillChip key={s} id={s} mastery={mastery(progress, s)} />
        ))}
      </div>
      <div className="recipe-grid">
        <section className="card">
          <h2>Mise en place</h2>
          <ul className="ingredients">
            {r.ingredients.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </section>
        <section className="card">
          <h2>Method</h2>
          <ol className="steps">
            {r.steps.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ol>
        </section>
      </div>
      <section className="card tag-table">
        <h2>Tags</h2>
        <dl>
          <dt>Technique</dt>
          <dd>{r.techniques.join(', ')}</dd>
          <dt>Cuisine</dt>
          <dd>{r.cuisine}</dd>
          {r.protein && (
            <>
              <dt>Protein</dt>
              <dd>{r.protein}</dd>
            </>
          )}
          {r.vegetable?.length ? (
            <>
              <dt>Vegetable</dt>
              <dd>{r.vegetable.join(', ')}</dd>
            </>
          ) : null}
          <dt>Season</dt>
          <dd>{r.season.length === 4 ? 'All year' : r.season.join(', ')}</dd>
          <dt>Difficulty</dt>
          <dd>{r.difficulty}</dd>
          <dt>Time</dt>
          <dd>{minutes(r.timeMinutes)}</dd>
          <dt>Proves</dt>
          <dd>
            {r.provesSkillIds.map((s, i) => (
              <span key={s}>
                {i > 0 && ', '}
                <a href={href('skill', s)}>{SKILL_BY_ID[s]?.name ?? s}</a>
              </span>
            ))}
          </dd>
          <dt>Used in</dt>
          <dd>
            {usedIn.map((l, i) => (
              <span key={l.id}>
                {i > 0 && ', '}
                <a href={href('lesson', l.id)}>
                  {l.number} {l.title}
                </a>
              </span>
            ))}
          </dd>
        </dl>
      </section>
      <a className="btn" href={href('recipes')}>
        Browse the recipe library
      </a>
    </div>
  );
}
