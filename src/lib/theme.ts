import { norm } from './text';

// Reads a free-text theme ("a rainy Sunday") and/or an ingredient list into signals the generator scores against.

export interface Intent {
  seasons: string[];
  cuisines: string[];
  tags: string[];
  richBias: number; // -1 lighter … +1 richer
  quick: boolean;
  ingredients: { label: string; terms: string[]; protein: boolean }[];
}

const CUES: [RegExp, Partial<Omit<Intent, 'ingredients'>>][] = [
  [/\b(spring|easter)\b/, { seasons: ['spring'], tags: ['fresh', 'light'] }],
  [/\b(summer|sunny|hot day|heat ?wave|patio|picnic|beach|backyard)\b/, { seasons: ['summer'], tags: ['fresh', 'light', 'smoky'], richBias: -1 }],
  [/\b(autumn|fall|harvest|orchard|thanksgiving|october|november)\b/, { seasons: ['autumn'], tags: ['autumn', 'cozy', 'apple', 'root vegetables'] }],
  [/\b(winter|snow|christmas|holiday|december|january|february|chilly|cold)\b/, { seasons: ['winter'], tags: ['winter', 'warming', 'cozy', 'comfort'], richBias: 1 }],
  [/\b(rain|rainy|storm|stormy|drizzle|grey|gray|cozy|cosy|fireside|hygge|wet)\b/, { seasons: ['autumn', 'winter'], tags: ['rainy', 'cozy', 'comfort', 'warming'], richBias: 1 }],
  [/\b(sunday|roast|family)\b/, { tags: ['sunday', 'comfort', 'classic', 'crowd'] }],
  [/\b(light|fresh|healthy|garden|bright|brunch|lunch)\b/, { tags: ['light', 'fresh', 'bright'], richBias: -1 }],
  [/\b(comfort|hearty|rich|indulgent|decadent)\b/, { tags: ['comfort', 'hearty', 'rich'], richBias: 1 }],
  [/\b(bbq|barbecue|smoke|smoky|smoked|pit|traeger)\b/, { tags: ['smoky', 'bbq'], cuisines: ['Southern'] }],
  [/\b(grill|grilled|cookout)\b/, { tags: ['smoky', 'steak'] }],
  [/\b(date|anniversary|romantic|valentine)\b/, { tags: ['date', 'elegant', 'celebration'] }],
  [/\b(celebrat\w*|birthday|party|special|fancy|graduation|dinner party|impress)\b/, { tags: ['celebration', 'elegant'] }],
  [/\b(crowd|friends|game|casual|kids|potluck)\b/, { tags: ['crowd', 'casual'] }],
  [/\b(quick|weeknight|easy|simple|fast|tired)\b/, { tags: ['quick', 'weeknight'], quick: true }],
  [/\b(spicy|heat|fiery|hot sauce)\b/, { tags: ['spicy'] }],
  [/\b(seafood|fish|coastal|ocean|sea|lobster|shellfish)\b/, { tags: ['seafood'] }],
  [/\b(chocolate)\b/, { tags: ['chocolate'] }],
  [/\b(apple|apples|cider)\b/, { tags: ['apple'] }],
  [/\b(french|bistro|paris|parisian|brasserie|provence)\b/, { cuisines: ['French'], tags: ['bistro', 'classic'] }],
  [/\b(italian|italy|tuscan|roman|rome|trattoria|nonna)\b/, { cuisines: ['Italian'] }],
  [/\b(japanese|japan|tokyo|izakaya)\b/, { cuisines: ['Japanese'] }],
  [/\b(mexican|mexico|taco|tacos|fiesta|cinco)\b/, { cuisines: ['Mexican'] }],
  [/\b(chinese|china|sichuan|szechuan|wok|cantonese)\b/, { cuisines: ['Chinese'] }],
  [/\b(indian|india|curry|masala|diwali)\b/, { cuisines: ['Indian'] }],
  [/\b(southern|soul|carolina|texas)\b/, { cuisines: ['Southern'] }]
];

// Ingredient words → what to look for in a recipe.
const PROTEIN = /steak|ribeye|sirloin|strip|beef|short rib|chuck|chicken|poultry|salmon|fish|cod|halibut|sole|seafood|shellfish|scallop|shrimp|prawn|pork|chop|tenderloin|bacon|ham/;

const SYNONYMS: [RegExp, string[]][] = [
  [/root veg|root vegetable|roots/, ['carrot', 'parsnip', 'potato', 'beet', 'celery root', 'turnip', 'root']],
  [/greens|salad|lettuce/, ['lettuce', 'frisee', 'little gem', 'watercress', 'spinach', 'leaves']],
  [/herb/, ['parsley', 'thyme', 'tarragon', 'basil', 'chive', 'chervil', 'dill', 'cilantro']],
  [/steak|ribeye|sirloin|strip/, ['steak', 'ribeye', 'strip']],
  [/\bbeef\b|short rib|chuck/, ['beef', 'short rib', 'chuck', 'steak', 'ribeye']],
  [/chicken|poultry/, ['chicken']],
  [/salmon/, ['salmon']],
  [/\bfish\b|cod|halibut|sole/, ['fish', 'salmon', 'cod', 'halibut', 'sole']],
  [/seafood|shellfish/, ['scallop', 'shrimp', 'salmon', 'fish']],
  [/scallop/, ['scallop']],
  [/shrimp|prawn/, ['shrimp']],
  [/pork|chop|tenderloin|bacon|ham/, ['pork', 'guanciale', 'lardon', 'ham', 'bacon']],
  [/potato/, ['potato']],
  [/mushroom/, ['mushroom', 'shiitake', 'cremini']],
  [/tomato/, ['tomato']],
  [/apple/, ['apple']],
  [/pear/, ['pear']],
  [/\begg/, ['egg', 'yolk']],
  [/cream/, ['cream', 'creme fraiche']],
  [/chocolate/, ['chocolate']],
  [/pasta|noodle|spaghetti/, ['pasta', 'spaghetti', 'tagliatelle', 'rigatoni']],
  [/rice/, ['rice', 'carnaroli', 'basmati']],
  [/lentil/, ['lentil']],
  [/green bean|haricot/, ['green bean', 'haricot']],
  [/carrot/, ['carrot']],
  [/onion|shallot|leek/, ['onion', 'shallot', 'leek']],
  [/corn|masa|tortilla/, ['masa', 'tortilla', 'corn']],
  [/wine/, ['wine']]
];

const STOP = /\b(a|an|the|some|whole|fresh|leftover|left over|bag of|box of|bunch of|few|lots of|of|my|i have|we have|got|in the fridge)\b/g;

const singular = (w: string) => (w.endsWith('oes') ? w.slice(0, -2) : w.endsWith('ies') ? w.slice(0, -3) + 'y' : w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w);

export function parseIngredients(text: string): Intent['ingredients'] {
  return norm(text)
    .split(/,|\n|;|\band\b|\+/)
    .map((s) => s.replace(/\d+(\.\d+)?\s*(kg|g|lb|lbs|oz|ml|l|x)?/g, ' ').replace(/\bwhole (chicken|bird)\b/, 'WHOLE$1').replace(STOP, ' ').replace(/WHOLE/, 'whole ').replace(/\s+/g, ' ').trim())
    .filter((s) => s.length > 1)
    .map((s) => {
      if (/whole (chicken|bird)/.test(s)) return { label: 'whole chicken', terms: ['whole chicken'], protein: true };
      const syn = SYNONYMS.filter(([re]) => re.test(s)).flatMap(([, t]) => t);
      const own = s.split(' ').map(singular).filter((w) => w.length > 2);
      return { label: s, terms: [...new Set(syn.length ? syn : own)], protein: PROTEIN.test(s) };
    });
}

export function parseIntent(theme: string, ingredientText: string): Intent {
  const t = norm(theme);
  const out: Intent = { seasons: [], cuisines: [], tags: [], richBias: 0, quick: false, ingredients: parseIngredients(ingredientText) };
  for (const [re, add] of CUES) {
    if (!re.test(t)) continue;
    out.seasons.push(...(add.seasons ?? []));
    out.cuisines.push(...(add.cuisines ?? []));
    out.tags.push(...(add.tags ?? []));
    out.richBias += add.richBias ?? 0;
    out.quick ||= !!add.quick;
  }
  // An ingredient list hints at seasons and tags too ("apples" → autumn).
  const ing = norm(ingredientText);
  if (/apple|pear|squash|pumpkin|root/.test(ing)) out.seasons.push('autumn');
  out.seasons = [...new Set(out.seasons)];
  out.cuisines = [...new Set(out.cuisines)];
  out.tags = [...new Set(out.tags)];
  out.richBias = Math.max(-1, Math.min(1, out.richBias));
  return out;
}

export function currentSeason(d = new Date()): string {
  const m = d.getMonth();
  return m <= 1 || m === 11 ? 'winter' : m <= 4 ? 'spring' : m <= 7 ? 'summer' : 'autumn';
}
