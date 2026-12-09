// Content integrity check: every reference resolves, every authored lesson fills the §4 template,
// and every prerequisite is taught by an earlier lesson (so the guided path can never dead-end).
import { LESSONS, LESSON_BY_ID, LESSON_ORDER } from '../src/content/curriculum';
import { RECIPES, RECIPE_BY_ID } from '../src/content/recipes';
import { SKILLS, SKILL_BY_ID } from '../src/content/skills';

const errors: string[] = [];
const err = (m: string) => errors.push(m);
const taughtBefore = new Set<string>();

for (const id of LESSON_ORDER) {
  const l = LESSON_BY_ID[id];
  for (const s of [...l.skillIds, ...l.prereqSkillIds]) if (!SKILL_BY_ID[s]) err(`${id}: unknown skill ${s}`);
  for (const s of l.prereqSkillIds) if (!taughtBefore.has(s)) err(`${id}: prereq ${s} is not taught by an earlier lesson`);
  for (const r of l.relatedLessonIds) if (!LESSON_BY_ID[r]) err(`${id}: unknown related lesson ${r}`);
  for (const r of l.recipeIds) if (!RECIPE_BY_ID[r]) err(`${id}: unknown recipe ${r}`);
  if (!l.objective.startsWith('After this you can') && !l.objective.startsWith('After this you')) err(`${id}: objective should start "After this you…"`);
  if (l.authored) {
    if (!l.why) err(`${id}: missing why`);
    if (l.concept.length < 2) err(`${id}: concept too thin`);
    if (!l.technique.length || l.technique.some((t) => t.steps.length < 2)) err(`${id}: technique missing/thin`);
    if (l.proTips.length < 3) err(`${id}: needs ≥3 pro tips`);
    if (l.commonMistakes.length < 3) err(`${id}: needs ≥3 common mistakes`);
    if (!l.drill) err(`${id}: missing drill`);
    if (!l.skillCheck.standard || !l.skillCheck.pass || !l.skillCheck.fail) err(`${id}: skill check incomplete`);
    if (l.checklist.length < 3) err(`${id}: checklist too short`);
    if (!l.relatedLessonIds.length) err(`${id}: no related lessons`);
  }
  if (!l.optional) l.skillIds.forEach((s) => taughtBefore.add(s));
}
for (const s of SKILLS) if (!LESSONS.some((l) => l.skillIds.includes(s.id))) err(`skill ${s.id} is taught by no lesson`);
for (const r of RECIPES) for (const s of r.provesSkillIds) if (!SKILL_BY_ID[s]) err(`recipe ${r.id}: unknown skill ${s}`);
for (const r of RECIPES) if (!LESSONS.some((l) => l.recipeIds.includes(r.id))) err(`recipe ${r.id} is not linked from any lesson`);
const ids = RECIPES.map((r) => r.id);
for (const id of ids) if (ids.indexOf(id) !== ids.lastIndexOf(id)) err(`duplicate recipe id ${id}`);
for (const r of RECIPES) if (r.ingredients.length < 2 || r.steps.length < 3) err(`recipe ${r.id} is too thin`);

const authored = LESSONS.filter((l) => l.authored).length;
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`✓ content OK — ${LESSONS.length} lessons (${authored} authored), ${SKILLS.length} skills, ${RECIPES.length} recipes`);
