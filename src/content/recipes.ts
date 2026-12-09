import type { Recipe } from '../types';
import { AUTHORED_RECIPES } from './authored';

// Demonstration recipes (§7). Phase 1 ships Module 1's; the library grows with each module.
// Never import Bull & Bear (Pit Book) or Di's pie-business recipes here.

const MODULE_1_RECIPES: Recipe[] = [
  {
    id: 'r-first-service',
    name: 'Your first "service": pan-roasted chicken thighs, lemon rice and a green salad',
    cuisine: 'French',
    techniques: ['service', 'mise en place', 'sear'],
    season: ['autumn', 'winter', 'spring', 'summer'],
    difficulty: 'easy',
    timeMinutes: 60,
    yield: '2–3 servings',
    protein: 'chicken',
    vegetable: ['lettuce', 'lemon'],
    ingredients: [
      'Bone-in, skin-on chicken thighs, 4–6, salted ahead if possible',
      'Long-grain rice, 200 g; water, 300 ml; butter, 15 g; zest of 1 lemon',
      'Lettuce, 100 g; olive oil, 3 tbsp; lemon juice, 1 tbsp; Dijon, ½ tsp',
      'Neutral oil, 1 tbsp; salt and pepper'
    ],
    steps: [
      'Write the ticket: "Chicken, rice, salad. Plate at 7:00." Work backward: the chicken fires at 6:25, the rice at 6:35, the salad is dressed at 6:58.',
      'Set up the stations (1.1): oven at 200 °C, plates in a low oven, landing zone by the stove, sink empty.',
      'At 6:25: sear the thighs skin-side down in an ovenproof skillet over medium, 10–12 min, until the skin is deep golden and releases. Flip and finish in the oven to 80 °C or more, about 15 min.',
      'At 6:35: rinse the rice, then simmer it covered with the water and a pinch of salt for 12 min. Rest it off the heat 10 min, then fluff with butter and lemon zest.',
      'Whisk the dressing. At 6:58, dress the salad.',
      'At 7:00: plate on warm plates, wipe the rims, and call "Service!" Note how close you got to the ticket time.'
    ],
    provesSkillIds: ['kitchen-map', 'station-discipline']
  },
  {
    id: 'r-crispy-skin-salmon',
    name: 'Crispy-skin salmon (fish spatula and thermometer practice)',
    cuisine: 'French',
    techniques: ['sear', 'tool fluency'],
    season: ['spring', 'summer', 'autumn'],
    difficulty: 'easy',
    timeMinutes: 20,
    yield: '2 servings',
    protein: 'salmon',
    ingredients: ['Skin-on salmon fillets, 2 × ~160 g, weighed', 'Kosher salt, about 1% of the fish weight (~3 g)', 'Neutral oil, 1 tbsp', 'Lemon; chives'],
    steps: [
      'Weigh the fish on the scale and weigh out 1% salt. Pat the skin bone-dry with the back of the knife and paper towels, then salt it.',
      'Heat a stainless skillet over medium-high until the oil shimmers.',
      'Lay the fillets skin-side down, away from you, and press them flat with the fish spatula for 10 s.',
      'Cook 4–6 min without moving them, until the skin is crisp and the flesh is opaque two-thirds of the way up.',
      'Slide the fish spatula under in one motion and flip. Probe the center: pull at 50–52 °C.',
      'Clear the board with the bench scraper. Serve skin-side up with lemon and chives.'
    ],
    provesSkillIds: ['tool-fluency']
  },
  {
    id: 'r-batch-chili',
    name: 'Big-batch chili, cooled and stored safely',
    cuisine: 'American',
    techniques: ['stew', 'food safety', 'cooling'],
    season: ['autumn', 'winter'],
    difficulty: 'easy',
    timeMinutes: 150,
    yield: '8 servings',
    protein: 'beef',
    vegetable: ['onion', 'pepper', 'tomato'],
    ingredients: [
      'Ground beef, 1 kg (raw: own board, own tongs)',
      'Onions, 2; bell peppers, 2; garlic, 4 cloves',
      'Chili powder, 3 tbsp; cumin, 2 tsp; oregano, 1 tsp',
      'Crushed tomatoes, 800 g; kidney beans, 2 × 400 g cans, drained',
      'Ice bath; shallow containers; tape and a Sharpie'
    ],
    steps: [
      'Prep the vegetables first on a clean board, then the raw beef last. Wash and sanitize the board and knife after the beef.',
      'Brown the beef in batches, then soften the vegetables and toast the spices. Add the tomatoes and beans and simmer 1 h.',
      'Check the temperature before serving: it should be above 60 °C on the stove. Leftovers sitting out start their 2-hour clock now.',
      'To cool: split the chili into shallow containers (5 cm deep) and set them in an ice bath, stirring, until below 21 °C. That must happen within 2 hours.',
      'Label with the name and date, and refrigerate (at or below 4 °C). Use within 4 days, or freeze.',
      'To reheat: bring it to 74 °C, checked with the thermometer.'
    ],
    provesSkillIds: ['kitchen-safety']
  },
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
