// Capstone dish profiles (§8). Only dishes that can be served as a course or a side are here;
// components (stock, roux, pastry, ferments) and drills are not offered as courses.
// Offsets are minutes relative to that course's plating time (negative = before).

export type DishRole = 'starter' | 'middle' | 'main' | 'side' | 'dessert';

export interface DishMeta {
  roles: DishRole[];
  rich: 1 | 2 | 3; // 1 light … 3 rich
  temp: 'hot' | 'cold' | 'room';
  tech: string; // technique family, for the "no repeated technique" rule
  service: 'ahead' | 'hold' | 'minute'; // 11.3 buckets
  dayOf: number; // hands-on minutes on the day
  ahead?: { when: 'day' | 'morning'; text: string };
  finish: [number, string][];
  oven?: [number, number, number][]; // [from, to, °C], relative to plating
  equipment?: string[];
  diet: { veg?: boolean; pesc?: boolean; gf?: boolean; df?: boolean };
  crunch?: boolean;
  complete?: boolean; // a main that needs no side
  tags: string[];
  pairs?: string[]; // sides that suit this main
  note?: string; // swap advice shown with the course
}

const V = { veg: true, pesc: true };

export const DISHES: Record<string, DishMeta> = {
  // ---------- Starters & middle courses ----------
  'r-salade-verte': {
    roles: ['starter'], rich: 1, temp: 'cold', tech: 'raw', service: 'minute', dayOf: 15,
    ahead: { when: 'morning', text: 'Make the Dijon vinaigrette; wash, spin and chill the leaves (9.2)' },
    finish: [[-2, 'Dress the salad by hand in a big bowl (9.2)']],
    diet: { ...V, gf: true, df: true }, tags: ['light', 'fresh', 'bright', 'classic', 'spring', 'summer']
  },
  'r-julienne-slaw': {
    roles: ['starter', 'side'], rich: 1, temp: 'cold', tech: 'raw', service: 'hold', dayOf: 25,
    ahead: { when: 'morning', text: 'Julienne the carrot and celery root; toss with lemon (1.4)' },
    finish: [[-10, 'Dress the julienne; chiffonade the herbs at the last second']],
    diet: { ...V, gf: true, df: true }, crunch: true, tags: ['light', 'fresh', 'bright', 'crunchy', 'autumn', 'winter']
  },
  'r-card-lentil-salad': {
    roles: ['starter'], rich: 1, temp: 'room', tech: 'simmer', service: 'ahead', dayOf: 10,
    ahead: { when: 'day', text: 'Cook and dress the lentil salad; refrigerate (1.3)' },
    finish: [[-40, 'Take the lentil salad out to come to room temperature'], [-3, 'Re-season the lentils (cold mutes salt and acid)']],
    diet: { ...V, gf: true, df: true }, tags: ['rustic', 'classic', 'hearty', 'make-ahead']
  },
  'r-seared-scallops': {
    roles: ['starter'], rich: 2, temp: 'hot', tech: 'sear', service: 'minute', dayOf: 15,
    ahead: { when: 'morning', text: 'Trim the scallops; dry them uncovered on a towel in the fridge' },
    finish: [[-8, 'Heat the pan for the scallops (5.1)'], [-5, 'Sear the scallops: 2 min, flip, baste 1 min']],
    diet: { pesc: true, gf: true }, tags: ['elegant', 'celebration', 'date', 'seafood']
  },
  'r-tempura': {
    roles: ['starter', 'main'], rich: 2, temp: 'hot', tech: 'fry', service: 'minute', dayOf: 50,
    ahead: { when: 'morning', text: 'Make dashi and tentsuyu; prep and score the shrimp; slice the vegetables (12.3)' },
    finish: [[-25, 'Heat the frying oil to 170 °C (clip on the thermometer)'], [-15, 'Mix the batter cold and lumpy'], [-12, 'Fry the tempura in small batches']],
    diet: { pesc: true, df: true }, crunch: true, tags: ['japanese', 'crunchy', 'light', 'celebration']
  },
  'r-kombu-shiitake-dashi': {
    roles: ['starter', 'middle'], rich: 1, temp: 'hot', tech: 'infuse', service: 'hold', dayOf: 15,
    ahead: { when: 'day', text: 'Cold-brew the kombu-shiitake dashi overnight (2.6)' },
    finish: [[-8, 'Warm the dashi with the tofu and shiitake'], [-2, 'Whisk in the miso off the heat']],
    diet: { ...V, df: true }, tags: ['light', 'japanese', 'warming', 'rainy', 'umami']
  },
  'r-chicken-consomme': {
    roles: ['starter', 'middle'], rich: 1, temp: 'hot', tech: 'clarify', service: 'hold', dayOf: 10,
    ahead: { when: 'day', text: 'Make the chicken consommé; chill (2.5)' },
    finish: [[-10, 'Reheat the consommé gently; warm the brunoise garnish']],
    diet: { gf: true, df: true }, tags: ['elegant', 'classic', 'celebration', 'warming', 'light']
  },
  'r-roasted-tomato-soup': {
    roles: ['starter', 'middle'], rich: 1, temp: 'hot', tech: 'soup', service: 'hold', dayOf: 15,
    ahead: { when: 'day', text: 'Roast, blend, sieve and season the tomato soup (10.1); chill' },
    finish: [[-12, 'Reheat the tomato soup; taste and adjust (salt, acid)']],
    diet: { ...V, gf: true, df: true }, tags: ['comfort', 'cozy', 'rainy', 'summer', 'autumn', 'bright']
  },
  'r-chicken-soup-layers': {
    roles: ['middle'], rich: 2, temp: 'hot', tech: 'soup', service: 'hold', dayOf: 30,
    ahead: { when: 'morning', text: 'Make the soup base through layer 3 (10.2)' },
    finish: [[-15, 'Bring the soup back to a simmer; cook the pasta in it'], [-2, 'Finish each bowl: parsley, lemon, flaky salt']],
    diet: {}, tags: ['comfort', 'cozy', 'rainy', 'warming', 'sunday']
  },
  'r-risotto-parmigiana': {
    roles: ['middle', 'main'], rich: 2, temp: 'hot', tech: 'risotto', service: 'minute', dayOf: 35, complete: true,
    ahead: { when: 'morning', text: 'Make or thaw stock; brunoise the shallot; grate the parmesan' },
    finish: [[-25, 'Heat the stock; toast the rice'], [-20, 'Wine, then stock a ladle at a time (7.4)'], [-2, 'Mantecatura off the heat; rest 1 min']],
    diet: { gf: true }, tags: ['comfort', 'cozy', 'italian', 'elegant', 'rainy'],
    note: 'For a vegetarian table, use vegetable stock.'
  },
  'r-tagliatelle': {
    roles: ['middle', 'main'], rich: 2, temp: 'hot', tech: 'pasta', service: 'minute', dayOf: 30, complete: true,
    ahead: { when: 'morning', text: 'Make, roll and cut the tagliatelle; nests on semolina (7.2)' },
    finish: [[-8, 'Boil the pasta water (1% salt)'], [-4, 'Cook the tagliatelle 2–3 min; toss with butter, pasta water, parmesan']],
    equipment: ['pasta-attachment'], diet: { ...V }, tags: ['italian', 'elegant', 'comfort', 'handmade']
  },
  'r-aglio-olio': {
    roles: ['middle'], rich: 1, temp: 'hot', tech: 'pasta', service: 'minute', dayOf: 20,
    finish: [[-14, 'Boil the pasta water; slice the garlic'], [-10, 'Cook the spaghetti'], [-3, 'Emulsify in the pan with pasta water (7.3)']],
    diet: { ...V, df: true }, tags: ['italian', 'quick', 'weeknight', 'light']
  },
  'r-carbonara': {
    roles: ['middle', 'main'], rich: 3, temp: 'hot', tech: 'pasta', service: 'minute', dayOf: 25, complete: true,
    finish: [[-14, 'Boil the pasta water (0.7% salt); render the guanciale'], [-10, 'Cook the pasta'], [-2, 'Off the heat: toss with the egg mixture and pasta water']],
    diet: {}, tags: ['italian', 'comfort', 'rich', 'rainy', 'weeknight']
  },

  // ---------- Mains ----------
  'r-roast-chicken': {
    roles: ['main'], rich: 2, temp: 'hot', tech: 'roast', service: 'hold', dayOf: 25,
    ahead: { when: 'day', text: 'Dry-brine the chicken uncovered on a rack (3.2)' },
    finish: [[-85, 'Take the chicken out of the fridge; truss it'], [-75, 'Chicken into the 220 °C oven (3.2)'], [-15, 'Probe: breast 68–70 °C, thigh 80 °C+. Rest on a rack; make the pan jus'], [-4, 'Carve']],
    oven: [[-75, -15, 220]], diet: { gf: true, df: true },
    tags: ['comfort', 'cozy', 'sunday', 'classic', 'rainy', 'autumn', 'winter', 'crowd'], pairs: ['r-roasted-roots', 'r-pomme-puree', 'r-haricots-verts']
  },
  'r-braised-short-ribs': {
    roles: ['main'], rich: 3, temp: 'hot', tech: 'braise', service: 'ahead', dayOf: 15,
    ahead: { when: 'day', text: 'Braise the short ribs (4.3); chill in the pot overnight' },
    finish: [[-60, 'Lift the fat cap off the short ribs; into a 150 °C oven to reheat, covered'], [-10, 'Reduce the braising liquid to nappé; glaze the ribs']],
    oven: [[-60, -5, 150]], diet: { gf: true, df: true },
    tags: ['comfort', 'cozy', 'hearty', 'rainy', 'winter', 'celebration', 'sunday', 'make-ahead'], pairs: ['r-pomme-puree', 'r-haricots-verts']
  },
  'r-boeuf-bourguignon': {
    roles: ['main'], rich: 3, temp: 'hot', tech: 'stew', service: 'ahead', dayOf: 20,
    ahead: { when: 'day', text: 'Make the boeuf bourguignon (4.4); chill overnight' },
    finish: [[-40, 'Skim and reheat the bourguignon gently on the stove'], [-15, 'Brown the mushrooms; glaze the pearl onions; fold in']],
    diet: {}, tags: ['comfort', 'cozy', 'hearty', 'rainy', 'winter', 'classic', 'bistro', 'crowd', 'make-ahead'], pairs: ['r-pomme-puree', 'r-dutch-oven-loaf']
  },
  'r-reverse-sear-steak': {
    roles: ['main'], rich: 3, temp: 'hot', tech: 'grill', service: 'minute', dayOf: 25,
    ahead: { when: 'day', text: 'Dry-brine the ribeye uncovered (3.4)' },
    finish: [[-70, 'Steak onto the Traeger at 110 °C'], [-12, 'At 46 °C: heat the cast iron until smoking'], [-8, 'Sear the steak 45–60 s a side; rest 5 min'], [-2, 'Slice across the grain']],
    equipment: ['traeger'], diet: { gf: true, df: true }, tags: ['celebration', 'date', 'smoky', 'summer', 'steak'], pairs: ['r-haricots-verts', 'r-browned-mushrooms', 'r-pomme-puree']
  },
  'r-steak-au-poivre': {
    roles: ['main'], rich: 3, temp: 'hot', tech: 'sear', service: 'minute', dayOf: 25,
    finish: [[-15, 'Crust the steaks with pepper; heat the pan'], [-12, 'Sear the steaks; rest'], [-5, 'Flambé the cognac safely (5.3); finish the sauce']],
    diet: { gf: true }, tags: ['celebration', 'date', 'bistro', 'classic', 'elegant', 'winter'], pairs: ['r-pomme-puree', 'r-haricots-verts']
  },
  'r-steak-frites-bearnaise': {
    roles: ['main'], rich: 3, temp: 'hot', tech: 'fry', service: 'minute', dayOf: 60, complete: true,
    ahead: { when: 'morning', text: 'Cut, rinse and first-fry the frites at 155 °C; make the béarnaise reduction (12.1)' },
    finish: [[-25, 'Make the béarnaise; hold in a thermos'], [-15, 'Sear the steaks; rest'], [-8, 'Second fry at 185 °C; salt']],
    diet: { gf: true }, crunch: true, tags: ['bistro', 'classic', 'celebration', 'date', 'french']
  },
  'r-pork-chop-cider-sauce': {
    roles: ['main'], rich: 2, temp: 'hot', tech: 'saute', service: 'minute', dayOf: 25,
    finish: [[-14, 'Sear the pork chops (5.2)'], [-6, 'Rest the chops; make the cider pan sauce']],
    diet: { gf: true }, tags: ['autumn', 'apple', 'weeknight', 'cozy', 'bistro'], pairs: ['r-pomme-puree', 'r-roasted-roots', 'r-haricots-verts']
  },
  'r-mise-chicken-pan-sauce': {
    roles: ['main'], rich: 2, temp: 'hot', tech: 'saute', service: 'minute', dayOf: 30,
    finish: [[-16, 'Sear the chicken breasts'], [-6, 'Rest; make the mushroom-shallot pan sauce']],
    diet: { gf: true }, tags: ['weeknight', 'classic', 'bistro'], pairs: ['r-pomme-puree', 'r-haricots-verts']
  },
  'r-smoked-chicken-thighs': {
    roles: ['main'], rich: 2, temp: 'hot', tech: 'smoke', service: 'hold', dayOf: 20,
    ahead: { when: 'day', text: 'Dry-brine the chicken thighs (3.5)' },
    finish: [[-100, 'Rub the thighs; onto the Traeger at 120 °C'], [-25, 'Raise the Traeger to 220 °C to crisp the skin'], [-5, 'Rest']],
    equipment: ['traeger'], diet: { gf: true, df: true }, tags: ['smoky', 'summer', 'casual', 'crowd', 'bbq'], pairs: ['r-tortillas-salsa-roja', 'r-julienne-slaw', 'r-roasted-roots']
  },
  'r-smoked-pork-tenderloin': {
    roles: ['main'], rich: 2, temp: 'hot', tech: 'smoke', service: 'hold', dayOf: 20,
    ahead: { when: 'morning', text: 'Trim and dry-brine the tenderloins (12.7)' },
    finish: [[-90, 'Rub; tenderloins onto the Traeger at 110 °C'], [-15, 'Glaze; raise to 200 °C'], [-6, 'Rest to 63 °C; slice']],
    equipment: ['traeger'], diet: { gf: true, df: true }, tags: ['smoky', 'summer', 'autumn', 'bbq', 'apple'], pairs: ['r-julienne-slaw', 'r-roasted-roots', 'r-pomme-puree']
  },
  'r-poached-salmon': {
    roles: ['main', 'starter'], rich: 1, temp: 'hot', tech: 'poach', service: 'minute', dayOf: 30,
    ahead: { when: 'morning', text: 'Make the court-bouillon (4.2)' },
    finish: [[-25, 'Bring the court-bouillon to 75–80 °C (clip the thermometer)'], [-14, 'Poach the salmon to 50–55 °C core']],
    diet: { pesc: true, gf: true }, tags: ['light', 'fresh', 'spring', 'summer', 'elegant', 'seafood'], pairs: ['r-haricots-verts', 'r-pomme-puree']
  },
  'r-beurre-blanc-fish': {
    roles: ['main', 'starter'], rich: 2, temp: 'hot', tech: 'sear', service: 'minute', dayOf: 30,
    finish: [[-20, 'Make the beurre blanc; hold in a thermos (10.3)'], [-8, 'Sear the fish']],
    diet: { pesc: true, gf: true }, tags: ['elegant', 'classic', 'seafood', 'spring', 'date'], pairs: ['r-haricots-verts', 'r-pomme-puree']
  },
  'r-crispy-skin-salmon': {
    roles: ['main'], rich: 2, temp: 'hot', tech: 'sear', service: 'minute', dayOf: 20,
    finish: [[-12, 'Dry and salt the salmon skin; heat the pan'], [-9, 'Sear skin-side down; flip; probe to 50–52 °C']],
    diet: { pesc: true, gf: true, df: true }, crunch: true, tags: ['quick', 'weeknight', 'seafood', 'fresh'], pairs: ['r-haricots-verts', 'r-pomme-puree']
  },
  'r-chicken-curry': {
    roles: ['main'], rich: 2, temp: 'hot', tech: 'curry', service: 'hold', dayOf: 60, complete: true,
    ahead: { when: 'morning', text: 'Make the curry through the simmer (12.6); it is better reheated' },
    finish: [[-25, 'Rinse and cook the basmati rice'], [-12, 'Reheat the curry; dal tadka'], [-2, 'Garam masala and cilantro']],
    diet: { gf: true }, tags: ['spicy', 'warming', 'cozy', 'rainy', 'indian', 'crowd', 'comfort']
  },
  'r-kung-pao-chicken': {
    roles: ['main'], rich: 2, temp: 'hot', tech: 'stir-fry', service: 'minute', dayOf: 40, complete: true,
    ahead: { when: 'morning', text: 'Cut the chicken; mix the sauce; prep the aromatics (12.5)' },
    finish: [[-25, 'Start the rice; velvet the chicken'], [-6, 'Stir-fry: chiles, chicken, aromatics, sauce, peanuts']],
    diet: { df: true }, crunch: true, tags: ['spicy', 'chinese', 'quick', 'weeknight']
  },
  'r-chicken-broccoli-stir-fry': {
    roles: ['main'], rich: 2, temp: 'hot', tech: 'stir-fry', service: 'minute', dayOf: 30, complete: true,
    finish: [[-25, 'Start the rice'], [-8, 'Stir-fry in batches (5.4)']],
    diet: { df: true }, tags: ['quick', 'weeknight', 'chinese']
  },
  'r-batch-chili': {
    roles: ['main'], rich: 2, temp: 'hot', tech: 'stew', service: 'ahead', dayOf: 15, complete: true,
    ahead: { when: 'day', text: 'Make the chili; cool it safely in shallow containers (1.7)' },
    finish: [[-30, 'Reheat the chili to 74 °C'], [-3, 'Toppings out']],
    diet: { gf: true, df: true }, tags: ['casual', 'crowd', 'game', 'cozy', 'rainy', 'spicy', 'make-ahead']
  },
  'r-sous-vide-chicken': {
    roles: ['main'], rich: 1, temp: 'hot', tech: 'sous-vide', service: 'hold', dayOf: 15,
    finish: [[-150, 'Bag the chicken; into the 63 °C bath'], [-6, 'Dry and sear hard']],
    equipment: ['sous-vide'], diet: { gf: true, df: true }, tags: ['modern', 'precise'], pairs: ['r-pomme-puree', 'r-haricots-verts']
  },
  'r-first-service': {
    roles: ['main'], rich: 2, temp: 'hot', tech: 'sear', service: 'minute', dayOf: 40, complete: true,
    finish: [[-35, 'Sear the chicken thighs skin-side down'], [-25, 'Thighs into a 200 °C oven; start the rice'], [-2, 'Dress the salad']],
    oven: [[-25, -5, 200]], diet: { gf: true }, tags: ['weeknight', 'casual', 'quick']
  },

  // ---------- Sides ----------
  'r-pomme-puree': {
    roles: ['side'], rich: 2, temp: 'hot', tech: 'puree', service: 'hold', dayOf: 35,
    finish: [[-50, 'Potatoes on in cold salted water'], [-25, 'Rice the potatoes; butter, then hot milk; sieve. Hold over a water bath (9.3)']],
    diet: { ...V, gf: true }, tags: ['comfort', 'silky', 'classic']
  },
  'r-roasted-roots': {
    roles: ['side'], rich: 1, temp: 'hot', tech: 'roast', service: 'hold', dayOf: 20,
    ahead: { when: 'morning', text: 'Cut the root vegetables; keep in cold water or dry in the fridge' },
    finish: [[-45, 'Roots onto the preheated pan at 220 °C (3.3)'], [-20, 'Flip and rotate the roots'], [-2, 'Sherry vinegar, thyme, flaky salt']],
    oven: [[-45, -5, 220]], diet: { ...V, gf: true, df: true }, crunch: true, tags: ['autumn', 'winter', 'rustic', 'comfort', 'root vegetables']
  },
  'r-haricots-verts': {
    roles: ['side'], rich: 1, temp: 'hot', tech: 'blanch', service: 'minute', dayOf: 15,
    ahead: { when: 'morning', text: 'Blanch and shock the green beans; dry and chill (4.1)' },
    finish: [[-4, 'Brown butter and almonds; toss the beans until hot']],
    diet: { ...V, gf: true }, crunch: true, tags: ['fresh', 'green', 'classic', 'bright']
  },
  'r-browned-mushrooms': {
    roles: ['side'], rich: 1, temp: 'hot', tech: 'saute', service: 'minute', dayOf: 15,
    finish: [[-10, 'Brown the mushrooms in batches (3.1)']],
    diet: { ...V, gf: true }, tags: ['autumn', 'earthy', 'umami']
  },
  'r-dutch-oven-loaf': {
    roles: ['side'], rich: 1, temp: 'room', tech: 'bake', service: 'ahead', dayOf: 10,
    ahead: { when: 'day', text: 'Bake the country loaf (8.3); cool fully, then store in paper' },
    finish: [[-10, 'Warm the bread 5 min in a low oven; slice']],
    diet: { ...V, df: true }, crunch: true, tags: ['rustic', 'handmade', 'crowd']
  },
  'r-tortillas-salsa-roja': {
    roles: ['side'], rich: 1, temp: 'hot', tech: 'masa', service: 'hold', dayOf: 50,
    ahead: { when: 'morning', text: 'Make the salsa roja; mix and rest the masa (12.4)' },
    finish: [[-30, 'Press and cook the tortillas; stack in a towel']],
    equipment: ['tortilla-press'], diet: { ...V, gf: true, df: true }, tags: ['mexican', 'casual', 'handmade', 'summer']
  },

  // ---------- Desserts ----------
  'r-custard-tart': {
    roles: ['dessert'], rich: 2, temp: 'room', tech: 'bake', service: 'ahead', dayOf: 5,
    ahead: { when: 'morning', text: 'Bake the custard tart (8.4); cool at least 2 h, do not refrigerate' },
    finish: [[-5, 'Slice the tart with a hot, wiped knife']],
    diet: { veg: true, pesc: true }, crunch: true, tags: ['classic', 'english', 'french', 'elegant', 'celebration']
  },
  'r-apple-tarte-fine': {
    roles: ['dessert'], rich: 2, temp: 'hot', tech: 'bake', service: 'ahead', dayOf: 10,
    ahead: { when: 'morning', text: 'Bake the apple tartes fines (rough puff made the day before)' },
    finish: [[-12, 'Rewarm the tartes 5 min at 180 °C'], [-2, 'Plate with crème fraîche']],
    oven: [[-12, -5, 180]], diet: { veg: true, pesc: true }, crunch: true, tags: ['apple', 'autumn', 'winter', 'cozy', 'classic', 'french']
  },
  'r-poached-pears': {
    roles: ['dessert'], rich: 1, temp: 'cold', tech: 'poach', service: 'ahead', dayOf: 10,
    ahead: { when: 'day', text: 'Poach the pears in red wine (4.2); cool in the liquid overnight' },
    finish: [[-20, 'Reduce the poaching liquid to a syrup'], [-2, 'Stand each pear in syrup; spoon of crème fraîche']],
    diet: { veg: true, pesc: true, gf: true, df: true }, tags: ['light', 'elegant', 'autumn', 'winter', 'make-ahead', 'fruit']
  },
  'r-creme-brulee': {
    roles: ['dessert'], rich: 2, temp: 'cold', tech: 'custard', service: 'ahead', dayOf: 10,
    ahead: { when: 'day', text: 'Bake the crème brûlées (8.4); chill overnight' },
    finish: [[-6, 'Sugar the tops and torch until amber; rest 2 min']],
    diet: { veg: true, pesc: true, gf: true }, crunch: true, tags: ['classic', 'elegant', 'celebration', 'date', 'french']
  },
  'r-pots-de-creme': {
    roles: ['dessert'], rich: 3, temp: 'cold', tech: 'custard', service: 'ahead', dayOf: 5,
    ahead: { when: 'day', text: 'Make the chocolate pots de crème; chill (8.4)' },
    finish: [[-3, 'Whipped cream, cocoa nibs, flaky salt']],
    diet: { veg: true, pesc: true, gf: true }, tags: ['chocolate', 'rich', 'celebration', 'date', 'make-ahead']
  },
  'r-cookie-experiment': {
    roles: ['dessert'], rich: 2, temp: 'room', tech: 'bake', service: 'ahead', dayOf: 5,
    ahead: { when: 'day', text: 'Make the cookie dough and rest it in the fridge (8.1)' },
    finish: [[-25, 'Bake the cookies at 180 °C'], [-5, 'Cool on the pan 5 min']],
    oven: [[-25, -12, 180]], diet: { veg: true, pesc: true }, crunch: true, tags: ['casual', 'crowd', 'comfort', 'kids']
  }
};
