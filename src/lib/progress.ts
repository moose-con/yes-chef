import { LESSONS, LESSON_BY_ID, LESSON_ORDER, MODULE_BY_ID } from '../content/curriculum';
import type { Lesson, LessonProgress, Mastery, Progress, Settings } from '../types';

// ---- Dates & streak ----

export function today(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addDays(iso: string, n: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  return today(new Date(y, m - 1, d + n));
}

/** Consecutive active days ending today (or yesterday — the streak survives until today ends). */
export function streak(activeDays: string[], now = new Date()): number {
  const set = new Set(activeDays);
  let cursor = today(now);
  if (!set.has(cursor)) cursor = addDays(cursor, -1);
  let n = 0;
  while (set.has(cursor)) {
    n++;
    cursor = addDays(cursor, -1);
  }
  return n;
}

// ---- Lesson & skill state ----

export function lessonProgress(p: Progress, id: string): LessonProgress {
  const lp = p.perLesson[id];
  const len = LESSON_BY_ID[id]?.checklist.length ?? 0;
  if (!lp) return { status: 'not_started', checklist: Array(len).fill(false), notes: '' };
  const checklist = Array.from({ length: len }, (_, i) => !!lp.checklist?.[i]);
  return { ...lp, checklist };
}

export function mastery(p: Progress, skillId: string): Mastery {
  return p.perSkill[skillId]?.mastery ?? 'not_started';
}

const RANK: Record<Mastery, number> = { not_started: 0, practicing: 1, mastered: 2 };

/** Placement: intermediate cooks may test out of Module 1; advanced of Modules 1–2. */
function placementOpen(p: Progress, lesson: Lesson): boolean {
  const n = MODULE_BY_ID[lesson.moduleId].number;
  if (p.settings.skillLevel === 'intermediate') return n <= 1;
  if (p.settings.skillLevel === 'advanced') return n <= 2;
  return false;
}

export type LockReason = { locked: false } | { locked: true; missingSkillIds: string[] };

export function lockState(p: Progress, lesson: Lesson): LockReason {
  if (p.settings.unlockMode === 'free') return { locked: false };
  if (lessonProgress(p, lesson.id).status !== 'not_started') return { locked: false };
  if (placementOpen(p, lesson)) return { locked: false };
  const missing = lesson.prereqSkillIds.filter((s) => RANK[mastery(p, s)] < RANK.practicing);
  return missing.length ? { locked: true, missingSkillIds: missing } : { locked: false };
}

export function missingEquipment(p: Progress, lesson: Lesson): string[] {
  return (lesson.requiresEquipment ?? []).filter((e) => !p.settings.equipment.includes(e));
}

/** The next lesson on the guided path: first unfinished, unlocked, non-optional lesson. */
export function nextLesson(p: Progress): Lesson | undefined {
  const last = p.lastLessonId && LESSON_BY_ID[p.lastLessonId];
  if (last && lessonProgress(p, last.id).status === 'in_progress') return last;
  for (const id of LESSON_ORDER) {
    const l = LESSON_BY_ID[id];
    if (l.optional) continue;
    if (lessonProgress(p, id).status === 'done') continue;
    if (!lockState(p, l).locked) return l;
  }
  return undefined;
}

export function courseStats(p: Progress) {
  const core = LESSONS.filter((l) => !l.optional);
  const done = core.filter((l) => lessonProgress(p, l.id).status === 'done').length;
  const remainingMinutes = core
    .filter((l) => lessonProgress(p, l.id).status !== 'done')
    .reduce((sum, l) => sum + l.estMinutes, 0);
  const perWeek = Math.max(1, p.settings.timePerSession * p.settings.sessionsPerWeek);
  return {
    total: core.length,
    done,
    pct: core.length ? done / core.length : 0,
    weeksLeft: Math.ceil(remainingMinutes / perWeek)
  };
}

export function moduleStats(p: Progress, moduleId: string) {
  const ids = MODULE_BY_ID[moduleId].lessonIds;
  const done = ids.filter((id) => lessonProgress(p, id).status === 'done').length;
  return { total: ids.length, done };
}

// ---- Mutations (pure: return a new Progress) ----

function touch(p: Progress, lessonId?: string): Progress {
  const d = today();
  return {
    ...p,
    activeDays: p.activeDays.includes(d) ? p.activeDays : [...p.activeDays, d].slice(-400),
    lastActive: new Date().toISOString(),
    lastLessonId: lessonId ?? p.lastLessonId
  };
}

function setSkills(p: Progress, skillIds: string[], to: Mastery): Progress {
  const now = new Date().toISOString();
  const perSkill = { ...p.perSkill };
  for (const id of skillIds) {
    const cur = perSkill[id]?.mastery ?? 'not_started';
    if (RANK[to] <= RANK[cur]) continue; // never demote via lesson actions
    perSkill[id] = { mastery: to, updatedAt: now, masteredAt: to === 'mastered' ? now : undefined };
  }
  return { ...p, perSkill };
}

function putLesson(p: Progress, id: string, lp: LessonProgress): Progress {
  return { ...p, perLesson: { ...p.perLesson, [id]: { ...lp, updatedAt: new Date().toISOString() } } };
}

export function withSettings(p: Progress, patch: Partial<Settings>): Progress {
  return { ...p, settings: { ...p.settings, ...patch }, settingsUpdatedAt: new Date().toISOString() };
}

/** Starting a lesson (or ticking any checklist box) puts its skills into "practicing". */
function start(p: Progress, lesson: Lesson): Progress {
  const lp = lessonProgress(p, lesson.id);
  let next = p;
  if (lp.status === 'not_started') {
    next = putLesson(next, lesson.id, { ...lp, status: 'in_progress', startedAt: new Date().toISOString() });
  }
  return setSkills(touch(next, lesson.id), lesson.skillIds, 'practicing');
}

export function startLesson(p: Progress, lessonId: string): Progress {
  return start(p, LESSON_BY_ID[lessonId]);
}

export function toggleChecklist(p: Progress, lessonId: string, index: number): Progress {
  const lesson = LESSON_BY_ID[lessonId];
  let next = start(p, lesson);
  const lp = lessonProgress(next, lessonId);
  const checklist = lp.checklist.slice();
  checklist[index] = !checklist[index];
  next = putLesson(next, lessonId, { ...lp, checklist });
  return next;
}

export function recordExam(p: Progress, lessonId: string, result: 'pass' | 'fail'): Progress {
  const lesson = LESSON_BY_ID[lessonId];
  let next = start(p, lesson);
  const lp = lessonProgress(next, lessonId);
  if (result === 'pass') {
    next = putLesson(next, lessonId, { ...lp, exam: 'pass', status: 'done', completedAt: new Date().toISOString() });
    next = setSkills(next, lesson.skillIds, 'mastered');
  } else {
    next = putLesson(next, lessonId, { ...lp, exam: 'fail', status: 'in_progress' });
  }
  return next;
}

export function setNotes(p: Progress, lessonId: string, notes: string): Progress {
  const lp = lessonProgress(p, lessonId);
  return putLesson(p, lessonId, { ...lp, notes });
}

/** Reopen a lesson to redo it. Skill mastery is kept (it was earned). */
export function resetLesson(p: Progress, lessonId: string): Progress {
  const lp = lessonProgress(p, lessonId);
  return putLesson(p, lessonId, {
    status: 'in_progress',
    checklist: lp.checklist.map(() => false),
    notes: lp.notes,
    startedAt: new Date().toISOString()
  });
}
