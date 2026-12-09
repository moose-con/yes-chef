import type { LessonContent, Recipe } from '../types';
import { M2, M2_RECIPES } from './module2';
import { M3, M3_RECIPES } from './module3';
import { M4, M4_RECIPES } from './module4';
import { M5, M5_RECIPES } from './module5';
import { M6, M6_RECIPES } from './module6';
import { M7, M7_RECIPES } from './module7';
import { M8, M8_RECIPES } from './module8';

export const AUTHORED: Record<string, LessonContent> = { ...M2, ...M3, ...M4, ...M5, ...M6, ...M7, ...M8 };
export const AUTHORED_RECIPES: Recipe[] = [
  ...M2_RECIPES,
  ...M3_RECIPES,
  ...M4_RECIPES,
  ...M5_RECIPES,
  ...M6_RECIPES,
  ...M7_RECIPES,
  ...M8_RECIPES
];
