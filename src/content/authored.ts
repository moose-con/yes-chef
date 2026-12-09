import type { LessonContent, Recipe } from '../types';
import { M2, M2_RECIPES } from './module2';
import { M3, M3_RECIPES } from './module3';
import { M4, M4_RECIPES } from './module4';

export const AUTHORED: Record<string, LessonContent> = { ...M2, ...M3, ...M4 };
export const AUTHORED_RECIPES: Recipe[] = [...M2_RECIPES, ...M3_RECIPES, ...M4_RECIPES];
