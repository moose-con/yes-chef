import { EQUIPMENT } from '../content/equipment';
import type { Progress, Settings } from '../types';

export const GOAL_OPTIONS = [
  'Cook like a pro on weeknights',
  'Master French technique & sauces',
  'Bake bread and pastry',
  'Cook across world cuisines',
  'Plate and serve a dinner party',
  'Tie classical technique to the pit'
];

// Pre-filled per §2 / §13: intermediate cook, locked kit, adaptive (all editable in onboarding).
export const DEFAULT_SETTINGS: Settings = {
  onboarded: false,
  name: 'Greg',
  skillLevel: 'intermediate',
  equipment: EQUIPMENT.filter((e) => e.owned).map((e) => e.id),
  timePerSession: 45,
  sessionsPerWeek: 3,
  goals: [GOAL_OPTIONS[0], GOAL_OPTIONS[1], GOAL_OPTIONS[5]],
  unlockMode: 'guided',
  theme: 'system',
  aiEnabled: true,
  aiEndpoint: 'http://localhost:11434',
  aiModel: 'deepseek-r1:32b',
  setupDone: []
};

export function freshProgress(): Progress {
  return {
    schemaVersion: 1,
    perLesson: {},
    perSkill: {},
    activeDays: [],
    capstones: [],
    settings: { ...DEFAULT_SETTINGS }
  };
}

/** Reset: fresh data with a new epoch, so the reset wins over older data on other devices. */
export function resetProgress(): Progress {
  return { ...freshProgress(), epoch: new Date().toISOString() };
}
