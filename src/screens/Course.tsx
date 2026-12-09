import { useStore } from '../lib/store';
import { lessonProgress, lockState, missingEquipment, moduleStats, withSettings } from '../lib/progress';
import { href } from '../lib/router';
import { LESSON_BY_ID, MODULES, MODULE_BY_ID } from '../content/curriculum';
import { SKILL_BY_ID } from '../content/skills';
import { EQUIPMENT_NAME } from '../content/equipment';
import { Empty, LevelTag, StatusTag, minutes } from '../components/ui';

export function Course() {
  const { progress, update } = useStore();
  const guided = progress.settings.unlockMode === 'guided';
  return (
    <div className="page">
      <div className="kicker">The course</div>
      <h1>From mise en place to graduation</h1>
      <p className="muted">
        Thirteen modules. French bistro is the spine, the World Road branches out, and the Capstone is your graduation dinner.
      </p>
      <div className="unlock-bar card">
        <div>
          <strong>{guided ? 'Guided path' : 'Free browsing'}</strong>
          <p className="small muted">
            {guided
              ? 'Lessons open when the skills they build on are at least Practicing.'
              : 'Every lesson is open. Your progress and skills still record as normal.'}
          </p>
        </div>
        <label className="switch">
          <input
            type="checkbox"
            checked={guided}
            onChange={() => update((p) => withSettings(p, { unlockMode: guided ? 'free' : 'guided' }))}
            aria-label="Guided path: unlock lessons in order"
          />
          <span aria-hidden />
        </label>
      </div>
      <ol className="module-list">
        {MODULES.map((m) => {
          const s = moduleStats(progress, m.id);
          const locked = m.lessonIds.every((lid) => lockState(progress, LESSON_BY_ID[lid]).locked);
          return (
            <li key={m.id}>
              <a className={`card module-card${locked ? ' locked' : ''}`} href={href('module', m.id)}>
                <div className="module-num">{m.number}</div>
                <div className="module-body">
                  <h2>{m.title}</h2>
                  <p className="muted small">{m.summary}</p>
                  <div className="meta">
                    <LevelTag level={m.level} />
                    <span>
                      {s.done}/{s.total} done
                    </span>
                    {locked && <span className="lock">🔒 Locked</span>}
                  </div>
                  <div className="bar thin">
                    <span style={{ width: `${(s.done / s.total) * 100}%` }} />
                  </div>
                </div>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function ModuleView({ id }: { id: string }) {
  const { progress } = useStore();
  const m = MODULE_BY_ID[id];
  if (!m) return <Empty title="Module not found" />;
  const prev = MODULES.find((x) => x.number === m.number - 1);
  const next = MODULES.find((x) => x.number === m.number + 1);

  return (
    <div className="page">
      <a className="back" href={href('course')}>
        ← Course
      </a>
      <div className="kicker">Module {m.number}</div>
      <h1>{m.title}</h1>
      <p className="muted">{m.summary}</p>
      <ol className="lesson-list">
        {m.lessonIds.map((lid) => {
          const l = LESSON_BY_ID[lid];
          const lp = lessonProgress(progress, lid);
          const lock = lockState(progress, l);
          const missingEq = missingEquipment(progress, l);
          return (
            <li key={lid}>
              <a className={`card lesson-card${lock.locked ? ' locked' : ''} status-${lp.status}`} href={href('lesson', lid)}>
                <div className="lesson-num big">{l.number}</div>
                <div className="lesson-body">
                  <h3>{l.title}</h3>
                  <p className="small">{l.objective}</p>
                  <div className="meta">
                    <LevelTag level={l.level} />
                    <StatusTag status={lp.status} />
                    <span>{minutes(l.estMinutes)}</span>
                    {l.optional && <span className="tag optional">Optional</span>}
                    {!l.authored && <span className="tag outline">Outline</span>}
                    {l.referenceNote && <span className="tag ref">Reference bridge</span>}
                  </div>
                  {lock.locked && (
                    <p className="lock small">
                      🔒 Unlocks when you’re practicing: {lock.missingSkillIds.map((s) => SKILL_BY_ID[s]?.name ?? s).join(', ')}
                    </p>
                  )}
                  {missingEq.length > 0 && (
                    <p className="small muted">
                      Needs: {missingEq.map((e) => EQUIPMENT_NAME[e] ?? e).join(', ')}
                      {l.optional ? ' (nice to have, so it never blocks your path)' : ''}
                    </p>
                  )}
                </div>
              </a>
            </li>
          );
        })}
      </ol>
      <div className="pager">
        {prev ? <a className="btn" href={href('module', prev.id)}>← Module {prev.number}</a> : <span />}
        {next && <a className="btn" href={href('module', next.id)}>Module {next.number} →</a>}
      </div>
    </div>
  );
}
