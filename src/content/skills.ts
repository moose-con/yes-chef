import type { Skill } from '../types';

// §6 — the chef's passport. Grouped by the module that first teaches each skill.
const s = (moduleId: string, list: [string, string][]): Skill[] =>
  list.map(([id, name]) => ({ id, name, moduleId }));

export const SKILLS: Skill[] = [
  ...s('m1', [
    ['kitchen-map', 'Kitchen map'],
    ['station-discipline', 'Station discipline'],
    ['mise-en-place', 'Mise en place'],
    ['recipe-literacy', 'Recipe literacy'],
    ['knife-grip', 'Knife grip'],
    ['brunoise', 'Brunoise'],
    ['julienne', 'Julienne'],
    ['dice', 'Dice'],
    ['knife-care', 'Knife care'],
    ['tool-fluency', 'Tool fluency'],
    ['kitchen-safety', 'Kitchen safety']
  ]),
  ...s('m2', [
    ['stock', 'Stock making'],
    ['fond', 'Fond'],
    ['roux', 'Roux'],
    ['mother-sauces', 'Mother sauces'],
    ['sauce-derivation', 'Sauce derivation'],
    ['clarification', 'Clarification'],
    ['flavor-bases', 'Flavor bases']
  ]),
  ...s('m3', [
    ['browning', 'Browning'],
    ['roast', 'Roast'],
    ['roast-veg', 'Roast vegetables'],
    ['grill', 'Grill'],
    ['smoke-intro', 'Smoke (intro)']
  ]),
  ...s('m4', [
    ['blanch-shock', 'Blanch / shock'],
    ['poach', 'Poach'],
    ['braise', 'Braise'],
    ['stew', 'Stew'],
    ['sous-vide', 'Sous-vide']
  ]),
  ...s('m5', [
    ['sear', 'Sear'],
    ['saute', 'Sauté'],
    ['pan-sauce', 'Pan sauce'],
    ['flambe', 'Flambé'],
    ['stir-fry', 'Stir-fry']
  ]),
  ...s('m6', [
    ['poach-egg', 'Poach an egg'],
    ['boil-egg', 'Boil an egg'],
    ['fry-egg', 'Fry an egg'],
    ['french-omelet', 'French omelet'],
    ['scramble', 'Scramble'],
    ['emulsion', 'Emulsion']
  ]),
  ...s('m7', [
    ['pasta-choice', 'Pasta choice'],
    ['fresh-pasta', 'Fresh pasta'],
    ['cook-pasta', 'Cook pasta'],
    ['risotto', 'Risotto']
  ]),
  ...s('m8', [
    ['baking-theory', 'Baking theory'],
    ['lamination', 'Lamination'],
    ['yeast-bread', 'Yeast bread'],
    ['custard', 'Custard'],
    ['cake', 'Cake']
  ]),
  ...s('m9', [
    ['veg-versatility', 'Vegetable versatility'],
    ['vinaigrette', 'Vinaigrette'],
    ['puree', 'Purée']
  ]),
  ...s('m10', [
    ['flavor-balance', 'Flavor balance'],
    ['seasoning', 'Seasoning'],
    ['sauce-from-scratch', 'Sauce from scratch'],
    ['ferment', 'Ferment']
  ]),
  ...s('m11', [
    ['plating', 'Plating'],
    ['garnish', 'Garnish'],
    ['service-timing', 'Service timing'],
    ['pairing', 'Pairing']
  ]),
  ...s('m12', [
    ['cuisine-french', 'French bistro plate'],
    ['cuisine-italian', 'Italian'],
    ['cuisine-japanese', 'Japanese'],
    ['cuisine-mexican', 'Mexican / masa'],
    ['cuisine-chinese', 'Chinese / wok'],
    ['cuisine-indian', 'Indian / curry'],
    ['cuisine-southern', 'Southern / BBQ']
  ]),
  ...s('m13', [
    ['menu-planning', 'Menu planning'],
    ['capstone-menu', 'Capstone menu'],
    ['graduation', 'Graduation dinner']
  ])
];

export const SKILL_BY_ID: Record<string, Skill> = Object.fromEntries(SKILLS.map((k) => [k.id, k]));
