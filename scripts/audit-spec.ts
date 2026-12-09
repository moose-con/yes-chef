// Phase 2 audit: compares the built curriculum with handoff §4 (template), §5 (curriculum), §2/§13 (gear), §14 (separation).
import { LESSONS, LESSON_BY_ID, MODULES } from '../src/content/curriculum';
import { RECIPE_BY_ID, RECIPES } from '../src/content/recipes';

// §5, transcribed: id → title exactly as the handoff lists it.
const SPEC: Record<string, string> = {
  '1.1': 'The professional kitchen', '1.2': 'Mise en place', '1.3': 'Reading & writing a recipe / recipe card',
  '1.4': 'Knife skills I — grip & the cuts', '1.5': 'Knife care & sharpening', '1.6': 'Tools of the trade', '1.7': 'Safety & sanitation',
  '2.1': 'Stocks & fonds', '2.2': 'The roux', '2.3': 'The five mother sauces', '2.4': 'Derivative sauces',
  '2.5': 'Consommé & clarification', '2.6': 'Broth vs stock vs dashi',
  '3.1': 'The Maillard reaction & browning', '3.2': 'Roasting proteins', '3.3': 'Roasting vegetables', '3.4': 'Grilling & high heat',
  '3.5': 'Smoke & low-and-slow (Bull & Bear bridge)',
  '4.1': 'Blanch & shock', '4.2': 'Poaching', '4.3': 'Braising', '4.4': 'Stewing', '4.5': 'Sous-vide (modern technique)',
  '5.1': 'The sear', '5.2': 'Sauté & the pan sauce (deglazing)', '5.3': 'Flambé (safe)', '5.4': 'Stir-frying (multi-cuisine bridge)',
  '6.1': 'Boiled eggs', '6.2': 'Fried eggs', '6.3': 'Omelets', '6.4': 'Scrambled (the pro way)', '6.5': 'Egg-based emulsions',
  '7.1': 'Dried vs fresh', '7.2': 'Fresh pasta', '7.3': 'Cooking pasta', '7.4': 'Grains & risotto',
  '8.1': 'The science of baking', '8.2': 'Lamination', '8.3': 'Yeast breads', '8.4': 'Cakes, tarts & custards',
  '9.1': 'The vegetable exam', '9.2': 'Salads & vinaigrettes', '9.3': 'Purées',
  '10.1': 'The flavor matrix', '10.2': 'Seasoning to taste', '10.3': 'Building a sauce from scratch',
  '10.4': 'Fermentation & preservation (multi-cuisine bridge)',
  '11.1': 'Plating principles', '11.2': 'Garnishes', '11.3': 'Service & timing', '11.4': 'Pairing basics (optional)',
  '12.1': 'French (consolidate the spine)', '12.2': 'Italian', '12.3': 'Japanese', '12.4': 'Mexican', '12.5': 'Chinese / Wok',
  '12.6': 'Indian', '12.7': 'Southern / BBQ (Bull & Bear bridge, reference only)',
  '13.1': 'How to plan a multi-course menu', '13.2': 'The capstone generator', '13.3': 'Service simulation'
};
const SPEC_LEVEL = (id: string) => { const m = +id.split('.')[0]; return m <= 2 ? 'Foundation' : m <= 8 ? 'Core' : 'Advanced'; };

const CUE = /cue:|until|golden|brown|translucent|smell|sizzl|glossy|coats|nappé|springs? back|wobble|crisp|tender|shimmer|bubbl|puff|opaque|reads? \d|°C/i;
const rows: string[] = [];
const issues: string[] = [];
const bad = (id: string, m: string) => issues.push(`${id}: ${m}`);

// Completeness
const built = new Set(LESSONS.map((l) => l.id));
for (const id of Object.keys(SPEC)) if (!built.has(id)) bad(id, 'MISSING from app');
for (const id of built) if (!SPEC[id]) bad(id, 'extra lesson not in §5');
if (MODULES.length !== 13) issues.push(`modules: ${MODULES.length} (expected 13)`);

for (const m of MODULES) {
  rows.push(`\nModule ${m.number} — ${m.title} (${m.lessonIds.length} lessons)`);
  for (const id of m.lessonIds) {
    const l = LESSON_BY_ID[id];
    if (SPEC[id] && l.title !== SPEC[id]) bad(id, `title "${l.title}" ≠ spec "${SPEC[id]}"`);
    if (l.level !== SPEC_LEVEL(id)) bad(id, `level ${l.level} ≠ ${SPEC_LEVEL(id)}`);
    // §4 fields 1–12 (13 = Notes, a UI field checked in the browser test)
    const steps = l.technique.flatMap((t) => t.steps);
    const cueSteps = steps.filter((s) => CUE.test(s)).length;
    const words = [l.why, ...l.concept, ...steps, ...l.proTips, ...l.commonMistakes.flatMap((x) => [x.mistake, x.fix]), l.drill, l.skillCheck.standard].join(' ').split(/\s+/).length;
    const f = {
      header: !!(l.id && l.title && l.moduleId && l.level && l.estMinutes),
      objective: /^After this you/.test(l.objective),
      why: l.why.length > 120,
      concept: l.concept.length >= 3,
      technique: steps.length >= 4,
      cues: cueSteps >= 2,
      proTips: l.proTips.length >= 3,
      mistakes: l.commonMistakes.length >= 3 && l.commonMistakes.every((x) => x.fix),
      drill: l.drill.length > 60,
      exam: !!(l.skillCheck.standard && l.skillCheck.pass && l.skillCheck.fail),
      checklist: l.checklist.length >= 5,
      related: l.relatedLessonIds.length >= 2,
      demoRecipe: l.recipeIds.length >= 1 && l.recipeIds.every((r) => RECIPE_BY_ID[r])
    };
    const missing = Object.entries(f).filter(([, ok]) => !ok).map(([k]) => k);
    missing.forEach((k) => bad(id, `field ${k} missing/thin`));
    rows.push(`  ${id.padEnd(5)} ${missing.length ? '✗ ' + missing.join(',') : '✓ all fields'}  (${words} words, ${steps.length} steps, ${cueSteps} cue steps)`);
  }
}

// Gear gating §2/§13
const gate = (id: string, optional: boolean, eq?: string) => {
  const l = LESSON_BY_ID[id];
  if (!!l.optional !== optional) bad(id, `should be ${optional ? 'optional' : 'core'}`);
  if (eq && !(l.requiresEquipment ?? []).includes(eq)) bad(id, `should list equipment ${eq}`);
};
gate('4.5', true, 'sous-vide');
gate('3.5', false, 'traeger'); gate('12.7', false, 'traeger');
gate('7.2', false, 'pasta-attachment'); gate('12.4', false, 'tortilla-press');
gate('6.5', false); ['8.1', '8.2', '8.3', '8.4'].forEach((id) => gate(id, false));
const optionalSkills = LESSONS.filter((l) => l.optional).flatMap((l) => l.skillIds);
for (const l of LESSONS) for (const s of l.prereqSkillIds) if (optionalSkills.includes(s)) bad(l.id, `requires optional skill ${s}`);

// Separation §14: references only
const refOnly = ['3.5', '12.7', '8.4'];
for (const id of refOnly) if (!LESSON_BY_ID[id].referenceNote) bad(id, 'missing reference-only note');
for (const r of RECIPES) if (/bull ?& ?bear|pit book|di'?s pie/i.test(JSON.stringify(r))) bad(r.id, 'recipe mentions Bull & Bear / Di (should be reference-only in lessons)');

console.log(rows.join('\n'));
console.log(`\n${LESSONS.length} lessons, ${RECIPES.length} recipes.`);
console.log(issues.length ? `\n${issues.length} ISSUES:\n` + issues.join('\n') : '\nNo issues.');
if (issues.length) process.exit(1);
