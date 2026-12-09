import type { Capstone, LessonProgress, Mastery, Progress, SkillProgress } from '../types';

// Merging two copies of progress (this device + the synced copy). Rules, in plain terms:
//  - A newer "Reset everything" replaces older data entirely.
//  - Lessons: the most recently changed copy of each lesson wins.
//  - Skills: higher mastery wins (a skill is never un-mastered by syncing).
//  - Active days: everything from both (so the streak counts work on either device).
//  - Settings: the most recently changed wins; a device that finished onboarding beats one that hasn't.

const RANK: Record<Mastery, number> = { not_started: 0, practicing: 1, mastered: 2 };
const STATUS_RANK = { not_started: 0, in_progress: 1, done: 2 } as const;

const lessonTime = (l: LessonProgress) => l.updatedAt ?? l.completedAt ?? l.startedAt ?? '';

function pickLesson(a: LessonProgress, b: LessonProgress): LessonProgress {
  const ta = lessonTime(a);
  const tb = lessonTime(b);
  if (ta !== tb) return ta > tb ? a : b;
  if (STATUS_RANK[a.status] !== STATUS_RANK[b.status]) return STATUS_RANK[a.status] > STATUS_RANK[b.status] ? a : b;
  return (a.notes?.length ?? 0) >= (b.notes?.length ?? 0) ? a : b;
}

function pickSkill(a: SkillProgress, b: SkillProgress): SkillProgress {
  if (RANK[a.mastery] !== RANK[b.mastery]) return RANK[a.mastery] > RANK[b.mastery] ? a : b;
  return (a.updatedAt ?? '') <= (b.updatedAt ?? '') ? a : b; // same level: keep the earliest date it was reached
}

function mergeRecord<T>(a: Record<string, T>, b: Record<string, T>, pick: (x: T, y: T) => T): Record<string, T> {
  const out: Record<string, T> = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = k in out ? pick(out[k], v) : v;
  return out;
}

/** Capstones: newest edit wins per menu (deletes are kept as tombstones so they stay deleted). */
function mergeCapstones(a: Capstone[], b: Capstone[]): Capstone[] {
  const by = new Map<string, Capstone>();
  for (const c of [...b, ...a]) {
    const cur = by.get(c.id);
    if (!cur || (c.updatedAt ?? c.createdAt) > (cur.updatedAt ?? cur.createdAt)) by.set(c.id, c);
  }
  return [...by.values()].sort((x, y) => (x.createdAt < y.createdAt ? 1 : -1));
}

/** `remote` is the synced copy; on an exact tie it wins (the first device to connect sets the baseline). */
export function mergeProgress(local: Progress, remote: Progress): Progress {
  const el = local.epoch ?? '';
  const er = remote.epoch ?? '';
  if (el !== er) return el > er ? local : remote;

  const settingsFrom = (() => {
    if (local.settings.onboarded !== remote.settings.onboarded) return local.settings.onboarded ? local : remote;
    return (local.settingsUpdatedAt ?? '') > (remote.settingsUpdatedAt ?? '') ? local : remote;
  })();
  const activeFrom = (local.lastActive ?? '') > (remote.lastActive ?? '') ? local : remote;

  return {
    schemaVersion: 1,
    epoch: local.epoch,
    perLesson: mergeRecord(local.perLesson, remote.perLesson, pickLesson),
    perSkill: mergeRecord(local.perSkill, remote.perSkill, pickSkill),
    activeDays: [...new Set([...local.activeDays, ...remote.activeDays])].sort().slice(-400),
    lastActive: activeFrom.lastActive,
    lastLessonId: activeFrom.lastLessonId,
    capstones: mergeCapstones(local.capstones, remote.capstones),
    settings: settingsFrom.settings,
    settingsUpdatedAt: settingsFrom.settingsUpdatedAt
  };
}

/** Key-order-independent JSON, so "did anything actually change?" is a string compare. */
export function canonical(v: unknown): string {
  return JSON.stringify(v, (_k, val) =>
    val && typeof val === 'object' && !Array.isArray(val)
      ? Object.fromEntries(Object.keys(val).sort().filter((k) => val[k] !== undefined).map((k) => [k, val[k]]))
      : val
  );
}
