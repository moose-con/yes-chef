import { useStore } from '../lib/store';
import { isIOS, isStandalone, saveDevice, useDevice } from '../lib/device';
import { SETUP_COUNT } from '../content/setup';
import { courseStats, lessonProgress, moduleStats, nextLesson, streak } from '../lib/progress';
import { href } from '../lib/router';
import { MODULES, MODULE_BY_ID } from '../content/curriculum';
import { SKILLS } from '../content/skills';
import { LevelTag, ProgressRing, minutes } from '../components/ui';

export function Home() {
  const { progress, sync } = useStore();
  const device = useDevice();
  const setupDone = (progress.settings.setupDone ?? []).length;
  const stats = courseStats(progress);
  const next = nextLesson(progress);
  const days = streak(progress.activeDays);
  const mastered = SKILLS.filter((s) => progress.perSkill[s.id]?.mastery === 'mastered').length;
  const practicing = SKILLS.filter((s) => progress.perSkill[s.id]?.mastery === 'practicing').length;
  const currentModule = next ? MODULE_BY_ID[next.moduleId] : MODULES[MODULES.length - 1];
  const ms = moduleStats(progress, currentModule.id);
  const nextStatus = next ? lessonProgress(progress, next.id).status : 'done';
  const { timePerSession, sessionsPerWeek, name } = progress.settings;

  return (
    <div className="page home">
      <header className="hero">
        <div>
          <div className="kicker">Bonjour, {name || 'Chef'}</div>
          <h1>Your station is set.</h1>
          <p className="muted">
            At {sessionsPerWeek} × {timePerSession} min a week, you’re about <strong>{stats.weeksLeft} weeks</strong> from your graduation dinner.
          </p>
        </div>
        <ProgressRing pct={stats.pct} label={`${Math.round(stats.pct * 100)}%`} sub={`${stats.done}/${stats.total} lessons`} />
      </header>

      {sync.status === 'error' && navigator.onLine ? (
        <a className="notice sync-line" href={href('sync')}>⚠ {sync.error}</a>
      ) : !sync.enabled ? (
        <a className="sync-line muted small" href={href('sync')}>Using another device too? Turn on sync →</a>
      ) : null}

      {isIOS() && !isStandalone() && !device.installHintDismissed && (
        <div className="card install-hint">
          <strong>Install Yes, Chef! on this iPhone</strong>
          <p className="small">
            Tap <strong>Share</strong> (the square with an arrow) → <strong>Add to Home Screen</strong> → <strong>Add</strong>. Then open it from the icon: it runs full-screen and works
            offline.
          </p>
          <button className="btn ghost small" onClick={() => saveDevice({ installHintDismissed: true })}>
            Got it
          </button>
        </div>
      )}
      {setupDone < SETUP_COUNT && (
        <a className="card setup-link" href={href('setup')}>
          <strong>Finish setup: {setupDone} of {SETUP_COUNT} done</strong>
          <span className="small muted">Home AI machine (Ollama + Tailscale), Mac and iPhone install, offline check</span>
        </a>
      )}

      {next ? (
        <a className="card next-card" href={href('lesson', next.id)}>
          <div className="kicker">{nextStatus === 'in_progress' ? 'Pick up where you left off' : 'Up next'}</div>
          <h2>
            <span className="lesson-num">{next.number}</span> {next.title}
          </h2>
          <p>{next.objective}</p>
          <div className="meta">
            <LevelTag level={next.level} />
            <span>{minutes(next.estMinutes)}</span>
            <span>Module {MODULE_BY_ID[next.moduleId].number}</span>
          </div>
          <span className="btn primary">{nextStatus === 'in_progress' ? 'Continue lesson' : 'Start lesson'} →</span>
        </a>
      ) : (
        <div className="card next-card">
          <div className="kicker">Service complete</div>
          <h2>Every lesson is done. Yes, Chef!</h2>
        </div>
      )}

      <div className="stat-row">
        <div className="card stat">
          <div className="stat-num">{days}</div>
          <div className="stat-label">day streak</div>
        </div>
        <div className="card stat">
          <div className="stat-num">{mastered}</div>
          <div className="stat-label">skills mastered</div>
        </div>
        <div className="card stat">
          <div className="stat-num">{practicing}</div>
          <div className="stat-label">practicing</div>
        </div>
      </div>

      <div className="card">
        <div className="kicker">Current module</div>
        <h2>
          {currentModule.number}. {currentModule.title}
        </h2>
        <div className="bar" aria-label={`${ms.done} of ${ms.total} lessons done`}>
          <span style={{ width: `${(ms.done / ms.total) * 100}%` }} />
        </div>
        <p className="muted small">
          {ms.done} of {ms.total} lessons done
        </p>
        <a className="btn" href={href('module', currentModule.id)}>
          Open module
        </a>
      </div>

      <nav className="quick-links" aria-label="Quick links">
        <a className="card ql" href={href('course')}>
          <strong>Course</strong>
          <span>13 modules, the full path</span>
        </a>
        <a className="card ql" href={href('skills')}>
          <strong>Chef’s passport</strong>
          <span>Your skill map</span>
        </a>
        <a className="card ql" href={href('recipes')}>
          <strong>Recipes</strong>
          <span>Demonstration library</span>
        </a>
        <a className="card ql" href={href('capstone')}>
          <strong>Capstone</strong>
          <span>The graduation dinner</span>
        </a>
      </nav>
    </div>
  );
}
