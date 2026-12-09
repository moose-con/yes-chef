import { RECIPE_BY_ID } from '../content/recipes';
import { LESSONS } from '../content/curriculum';
import { href } from '../lib/router';
import { Empty, SkillChip, minutes } from '../components/ui';
import { useStore } from '../lib/store';
import { mastery } from '../lib/progress';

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
      <p className="muted small">Techniques: {r.techniques.join(', ')} · Season: {r.season.join(', ')}</p>
    </div>
  );
}
