// Data model — handoff §9, plus the few fields the unlock / gating rules need.

export type Level = 'Foundation' | 'Core' | 'Advanced';
export type Mastery = 'not_started' | 'practicing' | 'mastered';
export type LessonStatus = 'not_started' | 'in_progress' | 'done';

export interface Module {
  id: string; // "m1"
  number: number;
  title: string;
  level: Level;
  summary: string;
  lessonIds: string[];
}

/** Authored, baked-in lesson content. User notes live in Progress, not here. */
export interface Lesson {
  id: string; // "1.4"
  moduleId: string;
  number: string; // display number, "1.4"
  title: string;
  level: Level;
  estMinutes: number;
  /** Skills this lesson teaches (moved to "practicing" when you start the drill, "mastered" on a passed exam). */
  skillIds: string[];
  /** Skills that must be at least "practicing" before this lesson unlocks (guided mode). */
  prereqSkillIds: string[];
  /** Equipment-gated and optional ("nice to have") — never blocks progress. */
  optional?: boolean;
  requiresEquipment?: string[];
  /** Reference-only bridge lesson (e.g. Bull & Bear). */
  referenceNote?: string;
  /** false = outline only (content arrives in Phase 2). */
  authored: boolean;

  objective: string;
  why: string;
  concept: string[]; // paragraphs
  technique: TechniqueBlock[];
  proTips: string[];
  commonMistakes: { mistake: string; fix: string }[];
  drill: string;
  skillCheck: { standard: string; pass: string; fail: string };
  checklist: string[];
  relatedLessonIds: string[];
  recipeIds: string[];
  /** Demonstration in one line (shown in outlines and when the demo isn't a full recipe). */
  demo?: string;
}

/** The written part of a lesson. Metadata (skills, prerequisites, time) stays in the course outline. */
export type LessonContent = Pick<
  Lesson,
  'why' | 'concept' | 'technique' | 'proTips' | 'commonMistakes' | 'drill' | 'skillCheck' | 'checklist' | 'relatedLessonIds' | 'recipeIds'
> &
  Partial<Pick<Lesson, 'objective' | 'demo'>>;

export interface TechniqueBlock {
  heading?: string;
  steps: string[];
}

export interface Skill {
  id: string;
  name: string;
  moduleId: string;
}

export interface Recipe {
  id: string;
  name: string;
  cuisine: string;
  techniques: string[];
  season: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  timeMinutes: number;
  yield?: string;
  protein?: string;
  vegetable?: string[];
  ingredients: string[];
  steps: string[];
  provesSkillIds: string[];
}

// ---- Capstone (§8, §13) ----

export type CourseRole = 'starter' | 'middle' | 'main' | 'dessert';
export type Dietary = 'vegetarian' | 'pescatarian' | 'gluten-free' | 'dairy-free';

export interface CapstoneConstraints {
  courses: 3 | 4;
  cuisine: string; // '' = any
  timeBudget: number; // day-of hands-on minutes, 0 = no limit
  dietary: Dietary[];
  guests: number;
}

export interface CapstoneCourse {
  role: CourseRole;
  recipeId: string;
  sideIds: string[];
  why: string;
  garnish?: string;
  serveAt: number; // minutes after the first course goes out
}

export interface ServiceStep {
  id: string;
  phase: 'day-before' | 'morning' | 'service';
  at: number; // minutes relative to the first course (negative = before); ignored for day-before
  course?: number; // index into courses
  kind: 'prep' | 'setup' | 'fire' | 'plate' | 'reset';
  text: string;
}

export interface MenuCheck {
  label: string;
  pass: boolean;
  detail?: string;
}

export interface ServiceRun {
  startedAt: string;
  speed: number; // 1 = real time; 10/60 = rehearsal
  startSim: number; // sim minute when the run started (relative to first course)
  pausedAt?: string;
  pausedTotalMs: number;
  ticks: Record<string, number>; // step id → sim minute when ticked
  finishedAt?: string;
  notes: string;
}

export interface Capstone {
  id: string;
  title: string;
  theme: string;
  ingredients: string[];
  constraints: CapstoneConstraints;
  courses: CapstoneCourse[];
  steps: ServiceStep[];
  checks: MenuCheck[];
  warnings: string[];
  engine: 'ai' | 'rules';
  model?: string;
  dinnerTime: string; // "19:00": when the first course goes out
  service?: ServiceRun;
  createdAt: string;
  updatedAt: string;
  deleted?: boolean;
}

// ---- User state (stored locally) ----

export interface LessonProgress {
  status: LessonStatus;
  checklist: boolean[];
  exam?: 'pass' | 'fail';
  notes: string;
  startedAt?: string;
  completedAt?: string;
  /** Last change on any device — used to merge when syncing. */
  updatedAt?: string;
}

export interface SkillProgress {
  mastery: Mastery;
  updatedAt: string;
  masteredAt?: string;
}

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced';
export type UnlockMode = 'guided' | 'free';
export type Theme = 'system' | 'light' | 'dark';

export interface Settings {
  onboarded: boolean;
  name: string;
  skillLevel: SkillLevel;
  equipment: string[];
  timePerSession: number; // minutes
  sessionsPerWeek: number;
  goals: string[];
  unlockMode: UnlockMode;
  theme: Theme;
  /** Capstone AI (§8): local Ollama running DeepSeek R1. */
  aiEnabled: boolean;
  /** Deprecated (Phase 4): addresses are per-device now (lib/device.ts). Kept for migration. */
  aiEndpoint: string;
  aiModel: string;
  /** Ticked items of the home AI machine setup checklist. */
  setupDone: string[];
}

export interface Progress {
  schemaVersion: 1;
  perLesson: Record<string, LessonProgress>;
  perSkill: Record<string, SkillProgress>;
  /** Local dates (YYYY-MM-DD) with any activity — the streak is derived from this. */
  activeDays: string[];
  lastActive?: string;
  lastLessonId?: string;
  capstones: Capstone[];
  settings: Settings;
  /** When settings were last changed (sync merge: newest wins). */
  settingsUpdatedAt?: string;
  /** Set by "Reset everything": when devices sync, the newer epoch replaces the older data. */
  epoch?: string;
}
