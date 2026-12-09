import type { Lesson, Level, Module } from '../types';
import { MODULE_1_LESSONS } from './module1';
import { AUTHORED } from './authored';

/**
 * Outline for lessons not yet authored (Phase 2 fills these in to the §11 standard).
 * They still carry real skills + prerequisites so the course structure and unlock rules are live now.
 */
function outline(
  id: string,
  title: string,
  level: Level,
  estMinutes: number,
  skillIds: string[],
  prereqSkillIds: string[],
  objective: string,
  demo?: string,
  extra: Partial<Lesson> = {}
): Lesson {
  return {
    id,
    moduleId: 'm' + id.split('.')[0],
    number: id,
    title,
    level,
    estMinutes,
    skillIds,
    prereqSkillIds,
    authored: false,
    objective,
    why: '',
    concept: [],
    technique: [],
    proTips: [],
    commonMistakes: [],
    drill: '',
    skillCheck: { standard: '', pass: '', fail: '' },
    checklist: [],
    relatedLessonIds: [],
    recipeIds: [],
    demo,
    ...extra
  };
}

const BULL_AND_BEAR =
  'Bridge lesson — reference only. Full Bull & Bear Smoke Collective recipes live in the separate Pit Book app and are never imported here.';

const OUTLINES: Lesson[] = [
  // Module 2 — Stocks, Fonds & the Mother Sauces
  outline('2.1', 'Stocks & fonds', 'Foundation', 240, ['stock', 'fond'], ['mise-en-place', 'dice', 'kitchen-safety'],
    'After this you can make a clear white, brown and fish stock and build a fond on purpose.', 'A brown stock'),
  outline('2.2', 'The roux', 'Foundation', 45, ['roux'], ['stock'],
    'After this you can cook a blond, brown and dark roux to the right color without scorching it.', 'A dark roux'),
  outline('2.3', 'The five mother sauces', 'Foundation', 90, ['mother-sauces'], ['roux'],
    'After this you can make a roux and build Béchamel and Velouté from scratch.', 'A Béchamel and a Mornay'),
  outline('2.4', 'Derivative sauces', 'Foundation', 60, ['sauce-derivation'], ['mother-sauces'],
    'After this you can turn any mother sauce into a named derivative sauce.', 'Mornay from Béchamel'),
  outline('2.5', 'Consommé & clarification', 'Foundation', 180, ['clarification'], ['stock'],
    'After this you can clarify a stock into a crystal-clear consommé using a raft.', 'A chicken consommé'),
  outline('2.6', 'Broth vs stock vs dashi', 'Foundation', 45, ['flavor-bases'], ['stock'],
    'After this you can explain and make the three families of flavor base, including a cold-brewed dashi.', 'Kombu-shiitake dashi'),

  // Module 3 — Dry Heat
  outline('3.1', 'The Maillard reaction & browning', 'Core', 30, ['browning'], ['fond'],
    'After this you can control browning on purpose — dry surface, right heat, right fat.'),
  outline('3.2', 'Roasting proteins', 'Core', 120, ['roast'], ['browning'],
    'After this you can roast poultry, pork or beef to a target internal temperature and rest it properly.', 'A roast chicken'),
  outline('3.3', 'Roasting vegetables', 'Core', 60, ['roast-veg'], ['browning'],
    'After this you can roast vegetables that are deeply browned outside and tender inside.', 'Roasted root vegetables'),
  outline('3.4', 'Grilling & high heat', 'Core', 60, ['grill'], ['roast'],
    'After this you can set up two-zone heat, manage flare-ups and account for carryover cooking.', 'A grilled steak'),
  outline('3.5', 'Smoke & low-and-slow (Bull & Bear bridge)', 'Core', 240, ['smoke-intro'], ['grill'],
    'After this you can explain smoke, bark and pit management and run a small cook on the Traeger.', 'A small smoked item',
    { referenceNote: BULL_AND_BEAR, requiresEquipment: ['traeger'] }),

  // Module 4 — Wet Heat
  outline('4.1', 'Blanch & shock', 'Core', 30, ['blanch-shock'], ['roast-veg'],
    'After this you can blanch vegetables to bright, seasoned, crisp-tender and lock them there.', 'Blanched green beans'),
  outline('4.2', 'Poaching', 'Core', 45, ['poach'], ['blanch-shock'],
    'After this you can hold a liquid at a true poach (71–82 °C) and poach fish, eggs or fruit.', 'Poached salmon'),
  outline('4.3', 'Braising', 'Core', 240, ['braise'], ['poach', 'fond'],
    'After this you can turn tough, collagen-rich cuts into a glossy, fork-tender braise.', 'Braised short rib'),
  outline('4.4', 'Stewing', 'Core', 150, ['stew'], ['braise'],
    'After this you can build a one-pot stew with layered flavor and evenly cooked pieces.', 'A bistro stew'),
  outline('4.5', 'Sous-vide (modern technique)', 'Core', 90, ['sous-vide'], ['poach'],
    'After this you can cook to an exact core temperature with a water bath and finish with a sear.', 'Sous-vide egg or breast',
    { optional: true, requiresEquipment: ['sous-vide'] }),

  // Module 5 — Pan Cooking
  outline('5.1', 'The sear', 'Core', 30, ['sear'], ['braise'],
    'After this you can put an even, deep-brown crust on a protein without overcooking the inside.'),
  outline('5.2', 'Sauté & the pan sauce (deglazing)', 'Core', 45, ['saute', 'pan-sauce'], ['sear'],
    'After this you can sauté a protein and turn the fond into a glossy pan sauce in under five minutes.', 'Pan sauce on a protein'),
  outline('5.3', 'Flambé (safe)', 'Core', 30, ['flambe'], ['pan-sauce'],
    'After this you can flambé safely — off the flame, measured spirit, lid in reach.'),
  outline('5.4', 'Stir-frying (multi-cuisine bridge)', 'Core', 45, ['stir-fry'], ['saute'],
    'After this you can stir-fry in the right order of operations at full heat on a home burner.', 'A simple stir-fry'),

  // Module 6 — Eggs
  outline('6.1', 'Boiled eggs', 'Core', 30, ['poach-egg', 'boil-egg'], ['saute'],
    'After this you can hit a soft, jammy or hard yolk by time and temperature, and poach a tight egg.'),
  outline('6.2', 'Fried eggs', 'Core', 20, ['fry-egg'], ['boil-egg'],
    'After this you can fry an egg sunny, over or basted with set whites and the yolk you want.'),
  outline('6.3', 'Omelets', 'Core', 30, ['french-omelet'], ['fry-egg'],
    'After this you can make a pale, smooth, three-egg French omelet rolled with a custardy center.'),
  outline('6.4', 'Scrambled (the pro way)', 'Core', 20, ['scramble'], ['french-omelet'],
    'After this you can make low-and-slow, small-curd, custardy scrambled eggs.'),
  outline('6.5', 'Egg-based emulsions', 'Core', 60, ['emulsion'], ['mother-sauces', 'scramble'],
    'After this you can make and rescue Hollandaise, mayonnaise, aioli and béarnaise.', 'A Hollandaise',
    { requiresEquipment: ['hand-mixer'] }),

  // Module 7 — Pasta & Grains
  outline('7.1', 'Dried vs fresh', 'Core', 20, ['pasta-choice'], ['emulsion'],
    'After this you can pick dried or fresh pasta (and the right shape) for any sauce.'),
  outline('7.2', 'Fresh pasta', 'Core', 120, ['fresh-pasta'], ['pasta-choice'],
    'After this you can make, rest, roll and cut egg pasta on the stand-mixer attachment.', 'Tagliatelle',
    { requiresEquipment: ['pasta-attachment'] }),
  outline('7.3', 'Cooking pasta', 'Core', 30, ['cook-pasta'], ['pasta-choice'],
    'After this you can cook pasta to al dente and finish it in the sauce with starchy water.'),
  outline('7.4', 'Grains & risotto', 'Core', 60, ['risotto'], ['cook-pasta', 'stock'],
    'After this you can make a risotto that flows "all\'onda" with a proper mantecatura.', 'A risotto'),

  // Module 8 — Baking & Pastry
  outline('8.1', 'The science of baking', 'Core', 45, ['baking-theory'], ['risotto'],
    'After this you can explain what gluten, sugar, fat and leaveners each do, and bake by weight.'),
  outline('8.2', 'Lamination', 'Core', 300, ['lamination'], ['baking-theory'],
    'After this you can laminate dough into distinct, flaky layers.', 'A puff pastry', { requiresEquipment: ['stand-mixer'] }),
  outline('8.3', 'Yeast breads', 'Core', 240, ['yeast-bread'], ['baking-theory'],
    'After this you can mix, proof and bake a loaf with an open crumb and a crackling crust.', 'A simple loaf',
    { requiresEquipment: ['stand-mixer'] }),
  outline('8.4', 'Cakes, tarts & custards', 'Core', 180, ['custard', 'cake'], ['baking-theory', 'emulsion'],
    'After this you can bake a set, silky custard in a crisp tart shell.', 'A custard tart',
    { referenceNote: "Di's pie-business recipes live separately and are never imported here." }),

  // Module 9 — Vegetables
  outline('9.1', 'The vegetable exam', 'Advanced', 180, ['veg-versatility'], ['baking-theory', 'blanch-shock', 'roast-veg'],
    'After this you can cook one vegetable ten different ways and say why each works.', 'One vegetable, 10 preparations'),
  outline('9.2', 'Salads & vinaigrettes', 'Advanced', 30, ['vinaigrette'], ['veg-versatility'],
    'After this you can build a stable vinaigrette by ratio and dress a salad properly.', 'A dressed salad'),
  outline('9.3', 'Purées', 'Advanced', 60, ['puree'], ['veg-versatility'],
    'After this you can make a silky, restaurant-smooth purée.', 'A potato or vegetable purée'),

  // Module 10 — Flavor
  outline('10.1', 'The flavor matrix', 'Advanced', 45, ['flavor-balance'], ['vinaigrette'],
    'After this you can diagnose a dish and fix it with acid, salt, fat, heat, umami or sweet.'),
  outline('10.2', 'Seasoning to taste', 'Advanced', 30, ['seasoning'], ['flavor-balance'],
    'After this you season in layers and taste-adjust like a pro, every time.'),
  outline('10.3', 'Building a sauce from scratch', 'Advanced', 60, ['sauce-from-scratch'], ['seasoning', 'pan-sauce', 'emulsion'],
    'After this you can make a beurre blanc and a compound butter without a recipe.', 'A beurre blanc'),
  outline('10.4', 'Fermentation & preservation (multi-cuisine bridge)', 'Advanced', 60, ['ferment'], ['flavor-balance'],
    'After this you can run a safe quick ferment and a quick pickle.', 'A quick ferment'),

  // Module 11 — Plating & Service
  outline('11.1', 'Plating principles', 'Advanced', 45, ['plating'], ['seasoning'],
    'After this you can plate with intent — odd numbers, height, negative space, the clock.'),
  outline('11.2', 'Garnishes', 'Advanced', 30, ['garnish'], ['plating'],
    'After this you can choose garnishes that add flavor or texture, not just color.'),
  outline('11.3', 'Service & timing', 'Advanced', 60, ['service-timing'], ['plating'],
    'After this you can run a timeline so multiple courses hit the pass on time.'),
  outline('11.4', 'Pairing basics (optional)', 'Advanced', 30, ['pairing'], ['plating'],
    'After this you can pair a drink to a dish using weight, acid and intensity.', undefined, { optional: true }),

  // Module 12 — The World Road
  outline('12.1', 'French (consolidate the spine)', 'Advanced', 120, ['cuisine-french'], ['plating'],
    'After this you can cook a complete bistro plate using the spine techniques.', 'A bistro plate'),
  outline('12.2', 'Italian', 'Advanced', 90, ['cuisine-italian'], ['cuisine-french', 'fresh-pasta'],
    'After this you cook Italian the "less is more" way — few ingredients, perfect technique.', 'A pasta'),
  outline('12.3', 'Japanese', 'Advanced', 90, ['cuisine-japanese'], ['cuisine-french', 'flavor-bases'],
    'After this you can make dashi-based dishes, proper rice and a light tempura.', 'Tempura or a rice bowl'),
  outline('12.4', 'Mexican', 'Advanced', 120, ['cuisine-mexican'], ['cuisine-french'],
    'After this you can work masa, press tortillas and build cooked and raw salsas.', 'Tortillas or tamales',
    { requiresEquipment: ['tortilla-press'] }),
  outline('12.5', 'Chinese / Wok', 'Advanced', 60, ['cuisine-chinese'], ['cuisine-french', 'stir-fry'],
    'After this you can velvet a protein, build a wok sauce and get real wok hei at home.', 'A wok dish'),
  outline('12.6', 'Indian', 'Advanced', 90, ['cuisine-indian'], ['cuisine-french'],
    'After this you can bloom whole and ground spices and build a layered curry.', 'A curry'),
  outline('12.7', 'Southern / BBQ (Bull & Bear bridge, reference only)', 'Advanced', 240, ['cuisine-southern'], ['cuisine-french', 'smoke-intro'],
    'After this you can tie the classical techniques to the pit.', 'One small smoked item',
    { referenceNote: BULL_AND_BEAR, requiresEquipment: ['traeger'] }),

  // Module 13 — Capstone
  outline('13.1', 'How to plan a multi-course menu', 'Advanced', 45, ['menu-planning'], ['service-timing', 'cuisine-french'],
    'After this you can design a menu with pace, contrast and build.'),
  outline('13.2', 'The capstone generator', 'Advanced', 30, ['capstone-menu'], ['menu-planning'],
    'After this you can turn a theme or a pantry into a balanced 3–4 course menu with a service plan.'),
  outline('13.3', 'Service simulation', 'Advanced', 240, ['graduation'], ['capstone-menu'],
    'After this you have cooked and served your graduation dinner, start to finish.')
];

export const MODULES: Module[] = [
  { id: 'm1', number: 1, title: 'Kitchen Foundations & Mise en Place', level: 'Foundation',
    summary: 'How a pro kitchen thinks and moves: the brigade, the station, the knife.', lessonIds: [] },
  { id: 'm2', number: 2, title: 'Stocks, Fonds & the Mother Sauces', level: 'Foundation',
    summary: 'The flavor foundations every French kitchen is built on.', lessonIds: [] },
  { id: 'm3', number: 3, title: 'Dry Heat: Roast, Bake, Grill', level: 'Core',
    summary: 'Browning, roasting, the grill — and a bridge to the pit.', lessonIds: [] },
  { id: 'm4', number: 4, title: 'Wet Heat: Poach, Braise, Stew, Blanch', level: 'Core',
    summary: 'Water, stock and time: from crisp-tender to fall-apart.', lessonIds: [] },
  { id: 'm5', number: 5, title: 'Pan Cooking: Sear, Sauté, Flambé, Stir-fry', level: 'Core',
    summary: 'The line cook’s workhorse moves.', lessonIds: [] },
  { id: 'm6', number: 6, title: 'Eggs: The Chef’s Exam', level: 'Core',
    summary: 'The classic test of control — heat, time, and emulsions.', lessonIds: [] },
  { id: 'm7', number: 7, title: 'Pasta & Grains', level: 'Core',
    summary: 'Fresh pasta on the mixer, perfect al dente, and risotto.', lessonIds: [] },
  { id: 'm8', number: 8, title: 'Baking & Pastry Basics', level: 'Core',
    summary: 'Gluten, lamination, bread, and custard.', lessonIds: [] },
  { id: 'm9', number: 9, title: 'Vegetables: The True Test of a Chef', level: 'Advanced',
    summary: 'One vegetable, ten ways — plus vinaigrettes and purées.', lessonIds: [] },
  { id: 'm10', number: 10, title: 'Flavor, Seasoning & Sauces', level: 'Advanced',
    summary: 'Balancing a plate, and building sauces without a recipe.', lessonIds: [] },
  { id: 'm11', number: 11, title: 'Plating, Garnish & Service', level: 'Advanced',
    summary: 'The plate as canvas, and running the pass.', lessonIds: [] },
  { id: 'm12', number: 12, title: 'The World Road', level: 'Advanced',
    summary: 'Seven cuisines built on the French spine.', lessonIds: [] },
  { id: 'm13', number: 13, title: 'The Capstone Dinner', level: 'Advanced',
    summary: 'Plan, generate and cook your graduation dinner.', lessonIds: [] }
];

// Phase 2: written lessons are laid over their outline (metadata stays single-source above).
export const LESSONS: Lesson[] = [
  ...MODULE_1_LESSONS,
  ...OUTLINES.map((o) => (AUTHORED[o.id] ? { ...o, ...AUTHORED[o.id], authored: true } : o))
];
export const LESSON_BY_ID: Record<string, Lesson> = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
export const MODULE_BY_ID: Record<string, Module> = Object.fromEntries(MODULES.map((m) => [m.id, m]));

for (const l of LESSONS) MODULE_BY_ID[l.moduleId].lessonIds.push(l.id);

/** Course order — the guided path. */
export const LESSON_ORDER: string[] = MODULES.flatMap((m) => m.lessonIds);
