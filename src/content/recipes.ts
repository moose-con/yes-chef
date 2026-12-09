import type { Recipe } from '../types';
import { AUTHORED_RECIPES } from './authored';

// Demonstration recipes (§7). Phase 1 ships Module 1's; the library grows with each module.
// Never import Bull & Bear (Pit Book) or Di's pie-business recipes here.

const MODULE_1_RECIPES: Recipe[] = [
  {
    id: 'r-mise-chicken-pan-sauce',
    name: 'Chicken breast with mushroom–shallot pan sauce (mise en place drill)',
    cuisine: 'French',
    techniques: ['mise en place', 'sear', 'pan sauce'],
    season: ['autumn', 'winter', 'spring'],
    difficulty: 'easy',
    timeMinutes: 40,
    yield: '2 servings',
    protein: 'chicken',
    vegetable: ['mushroom', 'shallot'],
    ingredients: [
      'Chicken breasts, boneless, skin-on if possible, 2 × ~200 g, patted dry and tempered 20 min',
      'Kosher salt, 1% of chicken weight (~4 g) + to taste',
      'Neutral oil, 15 ml (1 tbsp)',
      'Cremini mushrooms, sliced 5 mm, 150 g',
      'Shallot, brunoise, 40 g (1 medium)',
      'Thyme, picked leaves, 1 tsp',
      'Dry white wine, 80 ml, measured',
      'Chicken stock, 160 ml, measured',
      'Cold butter, cubed, 30 g, kept in the fridge until needed',
      'Parsley, chiffonade or fine chop, 1 tbsp',
      'Lemon, a wedge'
    ],
    steps: [
      'Mise: arrange everything on a tray in order of use, from chicken to parsley. Warm 2 plates. Set a rack on a sheet pan as the resting station.',
      'Season the chicken. Heat the oil in a stainless skillet over medium-high until it shimmers and moves like water.',
      'Lay the chicken in skin-side or presentation side down, away from you. Do not move it for 5–6 min, until the crust is deep golden and releases easily.',
      'Flip and lower the heat to medium. Cook until the thickest part reads 68–70 °C / 155–158 °F (carryover takes it to 74 °C / 165 °F). Rest it on the rack.',
      'Pour off all but 1 tbsp of fat. Add the mushrooms in one layer and leave them until browned, about 3 min. Stir and cook 2 min more.',
      'Add the shallot and thyme. Sweat 1 min until fragrant, with no color on the shallot.',
      'Deglaze with the wine, scraping up the fond. Reduce by about two-thirds, until it looks syrupy.',
      'Add the stock and reduce by half, until it lightly coats a spoon.',
      'Off the heat, swirl in the cold butter a few cubes at a time (monter au beurre) until glossy. Add the parsley, a squeeze of lemon, and taste and adjust the salt.',
      'Slice the chicken, add its resting juices to the sauce, and plate on the warm plates.'
    ],
    provesSkillIds: ['mise-en-place']
  },
  {
    id: 'r-card-lentil-salad',
    name: 'French green lentil salad: a model pro recipe card',
    cuisine: 'French',
    techniques: ['recipe card', 'simmer', 'vinaigrette'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    difficulty: 'easy',
    timeMinutes: 45,
    yield: '4 servings (~800 g)',
    vegetable: ['carrot', 'celery', 'shallot'],
    ingredients: [
      'Green (Puy) lentils, rinsed, 200 g',
      'Water, 1 L + bay leaf + thyme sprig',
      'Carrot, brunoise, 60 g',
      'Celery, brunoise, 40 g',
      'Shallot, brunoise, 30 g',
      'Kosher salt, 6 g + to taste',
      'Red wine vinegar, 30 ml',
      'Dijon mustard, 10 g',
      'Extra-virgin olive oil, 90 ml (3:1 oil to acid)',
      'Parsley, chopped, 10 g'
    ],
    steps: [
      'Simmer the lentils with the water, bay and thyme at a gentle simmer (small bubbles, not a boil) for 18–25 min, until tender but holding their shape. Cue: bite a few, and there should be no chalky center. ⚠ Critical: salt only in the last 5 min.',
      'While they simmer, whisk the vinegar, Dijon and 2 g of salt. Stream in the oil while whisking until emulsified. Cue: it should be thick and not separate for 30 seconds.',
      'Drain the lentils well. Dress them while warm, because warm lentils absorb the vinaigrette.',
      'Fold in the raw brunoise and the parsley. Taste: adjust the salt and add more vinegar if it tastes flat.',
      'Serve warm or at room temperature. It holds 3 days in the fridge, but re-season it before serving because cold mutes salt and acid.',
      'Notes: write here what you changed, the date, and the result.'
    ],
    provesSkillIds: ['recipe-literacy', 'brunoise']
  },
  {
    id: 'r-mirepoix-brunoise',
    name: 'Classic mirepoix, brunoise-cut',
    cuisine: 'French',
    techniques: ['knife skills', 'brunoise', 'sweat'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    difficulty: 'easy',
    timeMinutes: 25,
    yield: '~400 g, the base for a soup, sauce or braise',
    vegetable: ['onion', 'carrot', 'celery'],
    ingredients: [
      'Onion, brunoise 3 mm, 200 g (2 parts)',
      'Carrot, brunoise 3 mm, 100 g (1 part)',
      'Celery, brunoise 3 mm, 100 g (1 part)',
      'Butter or olive oil, 20 g',
      'Kosher salt, a pinch'
    ],
    steps: [
      'The ratio: 2 parts onion to 1 part carrot to 1 part celery, by weight.',
      'Brunoise the onion (see 1.4: halve, vertical cuts stopping short of the root, then cross-cut). Square off, plank, julienne and brunoise the carrot and celery.',
      'Check: all three vegetables should be the same 3 mm size, so they cook at the same rate.',
      'To use it right away, sweat in butter over medium-low with a pinch of salt for 6–8 min, until soft, translucent and sweet-smelling, with no browning. Or store it raw, covered, in the fridge for up to 2 days.'
    ],
    provesSkillIds: ['brunoise', 'dice', 'knife-grip']
  },
  {
    id: 'r-julienne-slaw',
    name: 'Carrot–celery root julienne with herb chiffonade',
    cuisine: 'French',
    techniques: ['knife skills', 'julienne', 'chiffonade'],
    season: ['autumn', 'winter'],
    difficulty: 'easy',
    timeMinutes: 25,
    yield: '2–4 servings as a side',
    vegetable: ['carrot', 'celery root'],
    ingredients: [
      'Carrots, julienne 3 × 3 × 50 mm, 200 g',
      'Celery root, peeled, julienne, 200 g',
      'Basil or mint, chiffonade, 6–8 leaves',
      'Dijon, 10 g; lemon juice, 20 ml; olive oil, 50 ml; salt to taste'
    ],
    steps: [
      'Square off the carrots and celery root, then cut them into 5 cm lengths, 3 mm planks, and 3 mm sticks.',
      'Toss the celery root with the lemon juice right away so it does not brown.',
      'Whisk the Dijon, lemon and salt, then whisk in the oil. Toss the vegetables in it.',
      'Chiffonade the herbs at the last second (roll tight and slice 1–2 mm) and fold them in.',
      'Check: every stick should be the same size, and the herbs should be green, not bruised black.'
    ],
    provesSkillIds: ['julienne', 'knife-grip']
  },
  {
    id: 'r-tomato-concasse',
    name: 'Tomato concassé',
    cuisine: 'French',
    techniques: ['blanch', 'shock', 'dice'],
    season: ['summer'],
    difficulty: 'easy',
    timeMinutes: 20,
    yield: '~250 g',
    vegetable: ['tomato'],
    ingredients: ['Ripe tomatoes, 4 medium (~500 g)', 'Pot of boiling water and a bowl of ice water', 'Salt, olive oil (optional)'],
    steps: [
      'Core the tomatoes and score a shallow X on the bottom of each.',
      'Blanch them 10–15 seconds, until the skin starts to curl back at the X. Move them straight into the ice water.',
      'Slip off the skins. Quarter the tomatoes, cut away the seeds and inner pulp (save it for stock or sauce), and lay the petals flat.',
      'Cut them into neat 6 mm dice. A sharp knife should cut cleanly through the flesh without crushing it.',
      'Use it raw (on bruschetta or as a garnish) or warm it briefly in olive oil with salt.'
    ],
    provesSkillIds: ['dice', 'knife-care']
  }
];

export const RECIPES: Recipe[] = [...MODULE_1_RECIPES, ...AUTHORED_RECIPES];

export const RECIPE_BY_ID: Record<string, Recipe> = Object.fromEntries(RECIPES.map((r) => [r.id, r]));
