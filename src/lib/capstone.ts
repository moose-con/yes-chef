import { DISHES, type DishMeta, type DishRole } from '../content/dishes';
import { RECIPE_BY_ID } from '../content/recipes';
import { LESSONS } from '../content/curriculum';
import type { Capstone, CapstoneConstraints, CapstoneCourse, CourseRole, Dietary, MenuCheck, Progress, Recipe, ServiceStep } from '../types';
import { mastery } from './progress';
import { norm } from './text';
import { currentSeason, parseIntent, type Intent } from './theme';

// ============================================================================================
// Rule-based capstone generator (§8 fallback) + the shared plan builder used by both engines.
// Menu logic follows lesson 13.1: pace (light → rich → light), contrast, build, and logistics.
// ============================================================================================

export interface MenuInput {
  theme: string;
  ingredients: string;
  constraints: CapstoneConstraints;
  dinnerTime: string;
}

export interface DraftCourse {
  role: CourseRole;
  recipeId: string;
  sideIds: string[];
  why?: string;
}

export const ROLE_LABEL: Record<CourseRole, string> = { starter: 'Appetizer', middle: 'Second course', main: 'Main', dessert: 'Dessert' };
const RICH = ['', 'light', 'medium', 'rich'];

export const recipeOf = (id: string): Recipe => RECIPE_BY_ID[id];
/** A menu-friendly dish name: drops ": a model pro recipe card" and "(…)" asides. */
export const dishName = (id: string): string => recipeOf(id).name.split(':')[0].split(' (')[0].trim();
const list = (xs: string[]) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
/** Starches count as one technique family (no risotto followed by pasta). */
const family = (tech: string) => (tech === 'pasta' || tech === 'risotto' ? 'starch' : tech === 'sear' || tech === 'saute' ? 'pan' : tech);
export const dishOf = (id: string): DishMeta => DISHES[id];

// ---------- Eligibility (hard constraints) ----------

const DIET_OK: Record<Dietary, (m: DishMeta) => boolean> = {
  vegetarian: (m) => !!m.diet.veg,
  pescatarian: (m) => !!m.diet.pesc,
  'gluten-free': (m) => !!m.diet.gf,
  'dairy-free': (m) => !!m.diet.df
};

export function eligible(id: string, role: DishRole, c: CapstoneConstraints, equipment: string[]): boolean {
  const m = DISHES[id];
  if (!m || !m.roles.includes(role)) return false;
  if (!c.dietary.every((d) => DIET_OK[d](m))) return false;
  if ((m.equipment ?? []).some((e) => !equipment.includes(e))) return false;
  return true;
}

export const candidates = (role: DishRole, c: CapstoneConstraints, equipment: string[]) =>
  Object.keys(DISHES).filter((id) => eligible(id, role, c, equipment));

// ---------- Scoring ----------

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}

const haystack = (id: string) => {
  const r = recipeOf(id);
  return norm([r.name, ...r.ingredients, r.protein ?? '', ...(r.vegetable ?? []), ...DISHES[id].tags].join(' '));
};

export function ingredientHits(id: string, intent: Intent): string[] {
  const h = haystack(id);
  const r = recipeOf(id);
  const star = norm(`${r.protein ?? ''} ${r.name} ${r.ingredients[0]}`); // proteins must be the dish's protein, not "chicken stock"
  return intent.ingredients.filter((i) => i.terms.some((t) => (i.protein ? star : h).includes(t))).map((i) => i.label);
}

function readiness(id: string, p: Progress): number {
  const skills = recipeOf(id).provesSkillIds;
  if (!skills.length) return 0;
  const v = skills.map((s) => ({ mastered: 1, practicing: 0.6, not_started: 0 })[mastery(p, s)]);
  return v.reduce((a, b) => a + b, 0) / v.length;
}

function score(id: string, role: DishRole, intent: Intent, c: CapstoneConstraints, p: Progress, rand: () => number): number {
  const m = DISHES[id];
  const r = recipeOf(id);
  let s = 0;
  const seasons = intent.seasons.length ? intent.seasons : [currentSeason()];
  const inSeason = r.season.some((x) => seasons.includes(x));
  s += inSeason ? (intent.seasons.length ? 3 : 1) : intent.seasons.length ? -4 : -1;
  if (c.cuisine) s += r.cuisine === c.cuisine ? 8 : (role === 'dessert' || role === 'side') && r.cuisine === 'French' ? 0 : -8;
  else if (intent.cuisines.length) s += intent.cuisines.includes(r.cuisine) ? 5 : -1;
  s += 2 * m.tags.filter((t) => intent.tags.includes(t)).length;
  s += 3 * ingredientHits(id, intent).length;
  const target = { starter: 1, middle: 1.5, main: Math.min(3, Math.max(1, 2 + intent.richBias + (intent.tags.includes('celebration') ? 0.5 : 0))), side: 1.5, dessert: 2 }[role];
  s -= 1.5 * Math.abs(m.rich - target);
  if (intent.quick) s -= m.dayOf / 15;
  if (m.roles[0] === role) s += 1;
  // Casual bakes (cookies, chili) only make the menu when the theme is casual.
  if (m.tags.includes('casual') && !intent.tags.some((t) => ['casual', 'crowd', 'quick', 'weeknight'].includes(t))) s -= 6;
  s += 1.5 * readiness(id, p);
  s += rand() * 2.5;
  return s;
}

// ---------- Checks (13.1's 8-point checklist) ----------

const ORDER: CourseRole[] = ['starter', 'middle', 'main', 'dessert'];

export function serveTimes(roles: CourseRole[]): number[] {
  const four = roles.includes('middle');
  return roles.map((r) => (four ? { starter: 0, middle: 25, main: 60, dessert: 110 } : { starter: 0, middle: 0, main: 35, dessert: 85 })[r]);
}

const protein = (id: string) => (DISHES[id].roles.includes('dessert') ? undefined : recipeOf(id).protein);

export function ovenConflicts(courses: DraftCourse[]): string[] {
  const times = serveTimes(courses.map((c) => c.role));
  const uses: { name: string; from: number; to: number; t: number }[] = [];
  courses.forEach((c, i) =>
    [c.recipeId, ...c.sideIds].forEach((id) =>
      (DISHES[id].oven ?? []).forEach(([a, b, t]) => uses.push({ name: dishName(id), from: times[i] + a, to: times[i] + b, t }))
    )
  );
  const out: string[] = [];
  for (let i = 0; i < uses.length; i++)
    for (let j = i + 1; j < uses.length; j++) {
      const x = uses[i], y = uses[j];
      if (x.from < y.to && y.from < x.to && Math.abs(x.t - y.t) > 15) out.push(`${x.name} (${x.t} °C) and ${y.name} (${y.t} °C)`);
    }
  return out;
}

export function checkMenu(courses: DraftCourse[], c: CapstoneConstraints): MenuCheck[] {
  const by = (r: CourseRole) => courses.find((x) => x.role === r);
  const main = by('main'), starter = by('starter'), middle = by('middle'), dessert = by('dessert');
  const rich = (x?: DraftCourse) => (x ? DISHES[x.recipeId].rich : 0);
  const prots = courses.map((x) => protein(x.recipeId)).filter((x): x is string => !!x && x !== 'egg');
  const techs = courses.map((x) => family(DISHES[x.recipeId].tech));
  const all = courses.flatMap((x) => [x.recipeId, ...x.sideIds]);
  const minuteHeavy = courses.filter((x) => [x.recipeId, ...x.sideIds].filter((id) => DISHES[id].service === 'minute').length > 1);
  const noCrunch = courses.filter((x) => ![x.recipeId, ...x.sideIds].some((id) => DISHES[id].crunch) && !x.why?.includes('Garnish'));
  const dayOf = all.reduce((s, id) => s + DISHES[id].dayOf, 0);
  const ovens = ovenConflicts(courses);
  const checks: MenuCheck[] = [
    {
      label: 'Pace: light → rich → light',
      pass: !!main && rich(starter) <= rich(main) && rich(middle) <= rich(main) && !(rich(dessert) === 3 && rich(main) === 3),
      detail: courses.map((x) => `${ROLE_LABEL[x.role]} ${RICH[rich(x)]}`).join(' → ')
    },
    { label: 'No main ingredient repeated', pass: new Set(prots).size === prots.length, detail: prots.join(', ') || 'meat-free' },
    { label: 'No technique repeated across courses', pass: new Set(techs).size === techs.length, detail: techs.join(', ') },
    { label: 'At least one cold or room-temperature element', pass: all.some((id) => DISHES[id].temp !== 'hot') },
    {
      label: 'Something crunchy in every course',
      pass: noCrunch.length === 0,
      detail: noCrunch.length ? `Add a crunchy garnish to: ${noCrunch.map((x) => ROLE_LABEL[x.role]).join(', ')}` : 'built in or garnished'
    },
    {
      label: 'At most one last-minute (à la minute) item per course',
      pass: minuteHeavy.length === 0,
      detail: minuteHeavy.length ? `Too much last-minute work in: ${minuteHeavy.map((x) => ROLE_LABEL[x.role]).join(', ')}` : undefined
    },
    { label: 'Dessert fully made ahead', pass: !!dessert && DISHES[dessert.recipeId].service === 'ahead' },
    { label: 'No oven conflicts', pass: ovens.length === 0, detail: ovens.length ? `Same time, different temperatures: ${ovens.join('; ')}` : undefined }
  ];
  if (c.timeBudget) checks.push({ label: `Fits your time budget (${Math.round(c.timeBudget / 60 * 10) / 10} h hands-on)`, pass: dayOf <= c.timeBudget, detail: `about ${dayOf} min hands-on on the day` });
  return checks;
}

// ---------- Garnish & "why this course" ----------

const GARNISH: Record<CourseRole, string> = {
  starter: 'Garnish: crispy shallots (11.2) for crunch',
  middle: 'Garnish: crispy shallots or toasted breadcrumbs for crunch',
  main: 'Garnish: crispy shallots or toasted nuts for crunch (11.2)',
  dessert: 'Garnish: toasted almonds or a crisp tuile for crunch'
};

function garnishFor(course: DraftCourse): string | undefined {
  return [course.recipeId, ...course.sideIds].some((id) => DISHES[id].crunch) ? undefined : GARNISH[course.role];
}

const TEMP: Record<DishMeta['temp'], string> = { hot: 'hot', cold: 'cold', room: 'room-temperature' };
const TECH: Record<string, string> = {
  raw: 'crisp raw vegetables', simmer: 'a gently simmered dish', sear: 'a seared dish', saute: 'a pan-cooked dish', poach: 'a delicate poach',
  fry: 'something fried and crisp', infuse: 'a clear broth', clarify: 'a clear broth', roast: 'a roast', risotto: 'a risotto', pasta: 'a pasta',
  braise: 'a slow braise', stew: 'a slow stew', grill: 'the grill', smoke: 'the smoker', curry: 'a spiced curry', 'stir-fry': 'a stir-fry',
  'sous-vide': 'a precise sous-vide', blanch: 'bright blanched vegetables', puree: 'a silky purée', bake: 'baking', custard: 'a custard', masa: 'fresh masa', soup: 'a silky soup'
};

function whyRules(course: DraftCourse, all: DraftCourse[], intent: Intent): string {
  const m = DISHES[course.recipeId];
  const r = recipeOf(course.recipeId);
  const main = all.find((x) => x.role === 'main')!;
  const mm = DISHES[main.recipeId];
  const hits = [...new Set([course.recipeId, ...course.sideIds].flatMap((id) => ingredientHits(id, intent)))];
  const uses = hits.length ? ` Uses your ${list(hits)}.` : '';
  const season = intent.seasons.length && r.season.some((s) => intent.seasons.includes(s)) ? ` In season for ${list(intent.seasons)}.` : '';
  const sides = course.sideIds.map((id) => dishName(id).toLowerCase());
  const mainName = dishName(main.recipeId).toLowerCase();
  switch (course.role) {
    case 'starter':
      return `Opens ${RICH[m.rich]} and ${TEMP[m.temp]}: ${TECH[m.tech] ?? m.tech} ahead of ${TECH[mm.tech] ?? 'the main'} at the center, so the palate is awake but not full.${uses}${season}`;
    case 'middle':
      return `A bridge course: ${TECH[m.tech] ?? m.tech}, ${RICH[m.rich]} enough to keep the meal building toward the ${mainName} without stealing its thunder.${uses}`;
    case 'main':
      return `The peak of the dinner and its ${m.rich === 3 ? 'richest' : 'most substantial'} course.${m.service === 'ahead' ? ' It is made the day before, so service stays calm.' : m.service === 'hold' ? ' It holds well, which buys you time for everything else.' : ' It is cooked to order, so everything around it is prepped ahead.'}${sides.length ? ` ${list(sides).replace(/^./, (c) => c.toUpperCase())} alongside for contrast.` : ''}${uses}${season}`;
    case 'dessert':
      return `Lands ${m.rich === 1 ? 'light' : 'gently'}${mm.rich === 3 ? ' after a rich main' : ''}: ${TEMP[m.temp]} and ${m.rich === 1 ? 'fresh' : m.rich === 3 ? 'indulgent, in a small portion' : 'satisfying'}, and fully made ahead, so the kitchen is clear by dessert.${uses}${season}`;
  }
}

// ---------- The generator ----------

export interface Generated {
  title: string;
  courses: DraftCourse[];
  warnings: string[];
}

export function generateRules(input: MenuInput, p: Progress, seed = Date.now()): Generated {
  const c = input.constraints;
  const eq = p.settings.equipment;
  const intent = parseIntent(input.theme, input.ingredients);
  const rand = rng(seed);
  const warnings: string[] = [];
  const top = (role: DishRole, n: number) =>
    candidates(role, c, eq)
      .map((id) => ({ id, s: score(id, role, intent, c, p, rand) }))
      .sort((a, b) => b.s - a.s)
      .slice(0, n);

  const roles: CourseRole[] = c.courses === 4 ? ['starter', 'middle', 'main', 'dessert'] : ['starter', 'main', 'dessert'];
  const mains = top('main', 7), starters = top('starter', 7), middles = roles.includes('middle') ? top('middle', 6) : [{ id: '', s: 0 }], desserts = top('dessert', 6);
  if (!mains.length || !starters.length || !desserts.length || (roles.includes('middle') && !middles.length)) {
    const missing = [!starters.length && 'appetizer', !mains.length && 'main', !desserts.length && 'dessert', roles.includes('middle') && !middles.length && 'second course'].filter(Boolean);
    throw new Error(`The recipe library has no ${missing.join(' or ')} that fits these constraints (${c.dietary.join(', ') || 'your kit'}). Try relaxing one.`);
  }

  let best: { score: number; courses: DraftCourse[] } | null = null;
  for (const mn of mains) {
    const mm = DISHES[mn.id];
    const sides = mm.complete ? [{ id: '', s: 0 }] : top('side', 10)
      .map((x) => ({ ...x, s: x.s + (mm.pairs?.includes(x.id) ? 4 : 0) + (DISHES[x.id].tech !== mm.tech ? 1 : -3) }))
      .sort((a, b) => b.s - a.s)
      .slice(0, 4);
    for (const st of starters) {
      if (st.id === mn.id) continue;
      for (const md of middles) {
        if (md.id && (md.id === st.id || md.id === mn.id)) continue;
        for (const ds of desserts)
          for (const sd of sides) {
            const courses: DraftCourse[] = roles.map((role) =>
              role === 'starter' ? { role, recipeId: st.id, sideIds: [] }
              : role === 'middle' ? { role, recipeId: md.id, sideIds: [] }
              : role === 'main' ? { role, recipeId: mn.id, sideIds: sd.id ? [sd.id] : [] }
              : { role, recipeId: ds.id, sideIds: [] }
            );
            let total = st.s + mn.s + ds.s + md.s + sd.s;
            const checks = checkMenu(courses.map((x) => ({ ...x, why: garnishFor(x) ? 'Garnish' : '' })), c);
            total -= 14 * checks.filter((k) => !k.pass).length;
            if (DISHES[st.id].temp !== mm.temp) total += 2;
            // Cover the cook's ingredients across the whole menu.
            const covered = new Set(courses.flatMap((x) => [x.recipeId, ...x.sideIds]).flatMap((id) => ingredientHits(id, intent)));
            total += 8 * covered.size;
            // A protein the cook listed should anchor the main course.
            const mainHits = new Set(ingredientHits(mn.id, intent));
            total += 10 * intent.ingredients.filter((i) => i.protein && mainHits.has(i.label)).length;
            if (!best || total > best.score) best = { score: total, courses };
          }
      }
    }
  }
  const courses = best!.courses;
  courses.forEach((x) => (x.why = whyRules(x, courses, intent)));

  const covered = new Set(courses.flatMap((x) => [x.recipeId, ...x.sideIds]).flatMap((id) => ingredientHits(id, intent)));
  const missed = intent.ingredients.filter((i) => !covered.has(i.label)).map((i) => i.label);
  if (missed.length) warnings.push(`No library dish uses: ${missed.join(', ')}. Serve them on the side, or swap a course.`);
  if (c.cuisine && courses.some((x) => recipeOf(x.recipeId).cuisine !== c.cuisine))
    warnings.push(`The library doesn't have a ${c.cuisine} dish for every course; the others are classic French.`);

  return { title: titleFor(input, intent), courses, warnings };
}

function titleFor(input: MenuInput, intent: Intent): string {
  if (input.theme.trim()) {
    const t = input.theme.trim().replace(/^an? /i, '');
    return t[0].toUpperCase() + t.slice(1);
  }
  const ing = intent.ingredients.map((i) => i.label).slice(0, 3);
  return ing.length ? `From the kitchen: ${ing.join(', ')}` : 'Capstone dinner';
}

/** Replace one course with the next-best eligible dish for that role, keeping the rest. */
export function swapCourse(cap: Capstone, index: number, p: Progress): DraftCourse[] {
  const intent = parseIntent(cap.theme, cap.ingredients.join(', '));
  const courses = cap.courses.map(({ role, recipeId, sideIds }) => ({ role, recipeId, sideIds: [...sideIds] }));
  const cur = courses[index];
  const used = new Set(courses.flatMap((x) => [x.recipeId, ...x.sideIds]));
  const rand = rng(Date.now());
  const options = candidates(cur.role === 'middle' ? 'middle' : cur.role, cap.constraints, p.settings.equipment)
    .filter((id) => !used.has(id))
    .map((id) => {
      const trial = courses.map((x, i) => (i === index ? { ...x, recipeId: id, sideIds: cur.role === 'main' ? pickSide(id, courses, cap.constraints, p) : [] } : x));
      const fails = checkMenu(trial.map((x) => ({ ...x, why: garnishFor(x) ? 'Garnish' : '' })), cap.constraints).filter((k) => !k.pass).length;
      return { id, trial, s: score(id, cur.role, intent, cap.constraints, p, rand) - 14 * fails };
    })
    .sort((a, b) => b.s - a.s);
  if (!options.length) return courses;
  const next = options[0].trial;
  next.forEach((x) => ((x as DraftCourse).why = whyRules(x, next, intent)));
  return next;
}

function pickSide(mainId: string, courses: DraftCourse[], c: CapstoneConstraints, p: Progress): string[] {
  const mm = DISHES[mainId];
  if (mm.complete) return [];
  const used = new Set(courses.flatMap((x) => [x.recipeId, ...x.sideIds]));
  const opts = candidates('side', c, p.settings.equipment).filter((id) => !used.has(id) && DISHES[id].tech !== mm.tech);
  const pref = opts.find((id) => mm.pairs?.includes(id));
  return pref ? [pref] : opts.slice(0, 1);
}

// ---------- Validation of an AI-proposed menu (DeepSeek may pick ids that don't fit) ----------

export function repairMenu(proposed: DraftCourse[], input: MenuInput, p: Progress): { courses: DraftCourse[]; warnings: string[] } {
  const c = input.constraints;
  const roles: CourseRole[] = c.courses === 4 ? ['starter', 'middle', 'main', 'dessert'] : ['starter', 'main', 'dessert'];
  const warnings: string[] = [];
  const fallback = generateRules(input, p, 7);
  const courses = roles.map((role) => {
    const got = proposed.find((x) => x.role === role);
    const ok = got && eligible(got.recipeId, role, c, p.settings.equipment);
    if (!ok) {
      const fb = fallback.courses.find((x) => x.role === role)!;
      warnings.push(
        got
          ? `The model chose “${recipeOf(got.recipeId)?.name ?? got.recipeId}” for the ${ROLE_LABEL[role].toLowerCase()}, which doesn't fit your constraints; swapped in a rule-based pick.`
          : `The model didn't give a ${ROLE_LABEL[role].toLowerCase()}; filled in with a rule-based pick.`
      );
      return { ...fb };
    }
    const sideIds = (got.sideIds ?? []).filter((id) => eligible(id, 'side', c, p.settings.equipment)).slice(0, 2);
    return { role, recipeId: got.recipeId, sideIds: role === 'main' ? (sideIds.length || DISHES[got.recipeId].complete ? sideIds : pickSide(got.recipeId, [], c, p)) : [], why: got.why?.trim() || undefined };
  });
  const intent = parseIntent(input.theme, input.ingredients);
  courses.forEach((x) => (x.why ||= whyRules(x, courses, intent)));
  return { courses, warnings };
}

// ---------- The plan: times, steps, mise (shared by both engines) ----------

let stepN = 0;
const sid = () => `s${++stepN}`;

export function buildCapstone(
  input: MenuInput,
  title: string,
  drafts: DraftCourse[],
  warnings: string[],
  engine: 'ai' | 'rules',
  model?: string,
  prev?: Capstone
): Capstone {
  stepN = 0;
  const sorted = [...drafts].sort((a, b) => ORDER.indexOf(a.role) - ORDER.indexOf(b.role));
  const times = serveTimes(sorted.map((x) => x.role));
  const courses: CapstoneCourse[] = sorted.map((x, i) => ({
    role: x.role,
    recipeId: x.recipeId,
    sideIds: x.sideIds,
    why: x.why ?? '',
    garnish: garnishFor(x),
    serveAt: times[i]
  }));

  const steps: ServiceStep[] = [];
  const dishes = courses.flatMap((c, i) => [c.recipeId, ...c.sideIds].map((id) => ({ id, i })));
  steps.push({ id: sid(), phase: 'day-before', at: 0, kind: 'prep', text: 'Shop for everything on the mise lists. Check the technique checklists: practice any skill still marked Not started.' });
  dishes.forEach(({ id, i }) => DISHES[id].ahead?.when === 'day' && steps.push({ id: sid(), phase: 'day-before', at: 0, course: i, kind: 'prep', text: DISHES[id].ahead!.text }));
  steps.push({ id: sid(), phase: 'morning', at: -300, kind: 'prep', text: 'Mise en place for every course on trays, labeled by course (1.2)' });
  dishes.forEach(({ id, i }) => DISHES[id].ahead?.when === 'morning' && steps.push({ id: sid(), phase: 'morning', at: -240, course: i, kind: 'prep', text: DISHES[id].ahead!.text }));
  steps.push({ id: sid(), phase: 'morning', at: -180, kind: 'prep', text: 'Set the table; write the service timeline at the stove (11.3)' });

  const firstFire = Math.min(-120, ...dishes.flatMap(({ id, i }) => DISHES[id].finish.map(([o]) => times[i] + o)));
  steps.push({ id: sid(), phase: 'service', at: Math.min(-120, firstFire - 10), kind: 'setup', text: 'Stations set (1.1): sink and dishwasher empty, towels, landing zone, timeline at eye level' });
  const ovens = new Map<number, number>();
  dishes.forEach(({ id, i }) => (DISHES[id].oven ?? []).forEach(([a, , t]) => ovens.set(t, Math.min(ovens.get(t) ?? Infinity, times[i] + a))));
  [...ovens].forEach(([t, at]) => steps.push({ id: sid(), phase: 'service', at: at - 20, kind: 'setup', text: `Preheat the oven to ${t} °C (check it with the oven thermometer)` }));
  if (dishes.some(({ id }) => DISHES[id].equipment?.includes('traeger'))) {
    const at = Math.min(...dishes.filter(({ id }) => DISHES[id].equipment?.includes('traeger')).flatMap(({ id, i }) => DISHES[id].finish.map(([o]) => times[i] + o)));
    steps.push({ id: sid(), phase: 'service', at: at - 20, kind: 'setup', text: 'Fire up the Traeger and let it settle at temperature' });
  }
  dishes.forEach(({ id, i }) => DISHES[id].finish.forEach(([o, text]) => steps.push({ id: sid(), phase: 'service', at: times[i] + o, course: i, kind: 'fire', text })));
  steps.push({ id: sid(), phase: 'service', at: -20, kind: 'setup', text: 'Warm plates for hot courses; chill plates for cold ones' });
  courses.forEach((c, i) => {
    if (c.garnish) steps.push({ id: sid(), phase: 'service', at: c.serveAt - 3, course: i, kind: 'fire', text: c.garnish.replace('Garnish: ', 'Garnish ready: ') });
    steps.push({ id: sid(), phase: 'service', at: c.serveAt, course: i, kind: 'plate', text: `Plate and send the ${ROLE_LABEL[c.role].toLowerCase()}: ${dishName(c.recipeId)}. Wipe the rims (11.1)` });
    const last = i === courses.length - 1;
    steps.push({ id: sid(), phase: 'service', at: c.serveAt + (last ? 25 : 10), course: i, kind: 'reset', text: last ? 'Break down the kitchen. Tomorrow: write the debrief (13.3)' : `Clear plates; reset your station for the ${ROLE_LABEL[courses[i + 1].role].toLowerCase()}` });
  });
  const KIND = { setup: 0, prep: 1, fire: 2, plate: 3, reset: 4 };
  const PH = { 'day-before': 0, morning: 1, service: 2 };
  steps.sort((a, b) => PH[a.phase] - PH[b.phase] || a.at - b.at || KIND[a.kind] - KIND[b.kind]);

  const now = new Date().toISOString();
  return {
    id: prev?.id ?? `cap-${Date.now().toString(36)}`,
    title,
    theme: input.theme.trim(),
    ingredients: input.ingredients.split(/,|\n/).map((s) => s.trim()).filter(Boolean),
    constraints: input.constraints,
    courses,
    steps,
    checks: checkMenu(courses.map((x) => ({ ...x, why: x.garnish ? 'Garnish' : '' })), input.constraints),
    warnings,
    engine,
    model,
    dinnerTime: input.dinnerTime,
    createdAt: prev?.createdAt ?? now,
    updatedAt: now
  };
}

/** Mise en place for a course: each dish's prepped ingredients plus the garnish. */
export function miseFor(course: CapstoneCourse): { name: string; items: string[] }[] {
  const out = [course.recipeId, ...course.sideIds].map((id) => ({ name: dishName(id), items: recipeOf(id).ingredients }));
  if (course.garnish) out.push({ name: 'Garnish', items: [course.garnish.replace('Garnish: ', '')] });
  return out;
}

/** Technique checklist: the skills each dish proves, plus those of the lesson that teaches it. */
export function skillsFor(course: CapstoneCourse): string[] {
  const ids = [course.recipeId, ...course.sideIds];
  const s = new Set<string>();
  for (const id of ids) {
    recipeOf(id).provesSkillIds.forEach((k) => s.add(k));
    // …plus the skills of the lesson that teaches the dish (its first appearance in the course).
    LESSONS.find((l) => l.recipeIds.includes(id) && l.moduleId !== 'm13')?.skillIds.forEach((k) => s.add(k));
  }
  return [...s];
}

/** "19:00" + minutes → "18:42". */
export function clock(dinnerTime: string, at: number): string {
  const [h, m] = dinnerTime.split(':').map(Number);
  const t = (((h * 60 + m + Math.round(at)) % 1440) + 1440) % 1440;
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
}
