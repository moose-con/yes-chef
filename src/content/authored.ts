import type { LessonContent, Recipe } from '../types';
import { M2, M2_RECIPES } from './module2';
import { M3, M3_RECIPES } from './module3';
import { M4, M4_RECIPES } from './module4';
import { M5, M5_RECIPES } from './module5';
import { M6, M6_RECIPES } from './module6';
import { M7, M7_RECIPES } from './module7';
import { M8, M8_RECIPES } from './module8';
import { M9, M9_RECIPES } from './module9';
import { M10, M10_RECIPES } from './module10';
import { M11, M11_RECIPES } from './module11';
import { M12, M12_RECIPES } from './module12';
import { M13, M13_RECIPES } from './module13';

export const AUTHORED: Record<string, LessonContent> = {
  ...M2, ...M3, ...M4, ...M5, ...M6, ...M7, ...M8, ...M9, ...M10, ...M11, ...M12, ...M13
};
export const AUTHORED_RECIPES: Recipe[] = [
  ...M2_RECIPES, ...M3_RECIPES, ...M4_RECIPES, ...M5_RECIPES, ...M6_RECIPES,
  ...M7_RECIPES, ...M8_RECIPES, ...M9_RECIPES, ...M10_RECIPES, ...M11_RECIPES, ...M12_RECIPES, ...M13_RECIPES
];
