import type { ReactNode } from 'react';
import type { Level, LessonStatus, Mastery } from '../types';
import { SKILL_BY_ID } from '../content/skills';

export function ProgressRing({ pct, size = 112, stroke = 10, label, sub }: { pct: number; size?: number; stroke?: number; label: string; sub?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="ring" style={{ width: size, height: size }} role="img" aria-label={`${label} ${sub ?? ''}`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--line)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.min(1, Math.max(0, pct)))}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="ring-label">
        <strong>{label}</strong>
        {sub && <span>{sub}</span>}
      </div>
    </div>
  );
}

export function LevelTag({ level }: { level: Level }) {
  return <span className={`tag level-${level.toLowerCase()}`}>{level}</span>;
}

const STATUS_TEXT: Record<LessonStatus, string> = { not_started: 'Not started', in_progress: 'In progress', done: 'Done' };
export function StatusTag({ status }: { status: LessonStatus }) {
  return <span className={`tag status-${status}`}>{STATUS_TEXT[status]}</span>;
}

const MASTERY_TEXT: Record<Mastery, string> = { not_started: 'Not started', practicing: 'Practicing', mastered: 'Mastered' };
export function SkillChip({ id, mastery }: { id: string; mastery: Mastery }) {
  return (
    <span className={`chip mastery-${mastery}`} title={MASTERY_TEXT[mastery]}>
      <span className="dot" aria-hidden />
      {SKILL_BY_ID[id]?.name ?? id}
      <span className="sr-only"> — {MASTERY_TEXT[mastery]}</span>
    </span>
  );
}

export function Section({ title, kicker, children, id }: { title: string; kicker?: string; children: ReactNode; id?: string }) {
  return (
    <section className="lesson-section" id={id}>
      {kicker && <div className="kicker">{kicker}</div>}
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="card empty">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export function minutes(m: number): string {
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} h ${r} min` : `${h} h`;
}
