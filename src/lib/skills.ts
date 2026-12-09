import { LESSONS } from '../content/curriculum';
import { RECIPES } from '../content/recipes';
import type { Lesson, Recipe } from '../types';

/** Lessons that teach a skill (where it moves to Practicing / Mastered). */
export const taughtBy = (skillId: string): Lesson[] => LESSONS.filter((l) => l.skillIds.includes(skillId));
/** Lessons that need this skill at least Practicing before they unlock. */
export const unlocks = (skillId: string): Lesson[] => LESSONS.filter((l) => l.prereqSkillIds.includes(skillId));
/** Demonstration recipes that prove this skill. */
export const provenBy = (skillId: string): Recipe[] => RECIPES.filter((r) => r.provesSkillIds.includes(skillId));
