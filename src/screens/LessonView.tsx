import { useStore } from '../lib/store';
import {
  lessonProgress,
  lockState,
  mastery,
  missingEquipment,
  recordExam,
  resetLesson,
  setNotes,
  startLesson,
  toggleChecklist
} from '../lib/progress';
import { href } from '../lib/router';
import { LESSONS, LESSON_BY_ID, LESSON_ORDER, MODULE_BY_ID } from '../content/curriculum';
import { RECIPE_BY_ID } from '../content/recipes';
import { SKILL_BY_ID } from '../content/skills';
import { EQUIPMENT_NAME } from '../content/equipment';
import { Empty, LevelTag, Section, SkillChip, StatusTag, minutes } from '../components/ui';

const TOC = [
  ['why', 'Why'],
  ['concept', 'Concept'],
  ['technique', 'Technique'],
  ['tips', 'Pro tips'],
  ['mistakes', 'Mistakes'],
  ['drill', 'Drill'],
  ['exam', 'Exam'],
  ['checklist', 'Checklist'],
  ['recipes', 'Recipes'],
  ['notes', 'Notes']
];

export function LessonView({ id }: { id: string }) {
  const { progress, update } = useStore();
  const lesson = LESSON_BY_ID[id];
  if (!lesson) return <Empty title="Lesson not found" />;

  const mod = MODULE_BY_ID[lesson.moduleId];
  const lp = lessonProgress(progress, id);
  const lock = lockState(progress, lesson);
  const missingEq = missingEquipment(progress, lesson);
  const idx = LESSON_ORDER.indexOf(id);
  const prev = LESSON_BY_ID[LESSON_ORDER[idx - 1]];
  const next = LESSON_BY_ID[LESSON_ORDER[idx + 1]];
  const ticked = lp.checklist.filter(Boolean).length;

  const teachers = (skillId: string) => LESSONS.find((l) => l.skillIds.includes(skillId));

  const header = (
    <>
      <a className="back" href={href('module', mod.id)}>
        ← Module {mod.number}: {mod.title}
      </a>
      <header className="lesson-header">
        <div className="kicker">
          Lesson {lesson.number} · Module {mod.number}
        </div>
        <h1>{lesson.title}</h1>
        <div className="meta">
          <LevelTag level={lesson.level} />
          <StatusTag status={lp.status} />
          <span>⏱ {minutes(lesson.estMinutes)}</span>
          {lesson.optional && <span className="tag optional">Optional</span>}
        </div>
        <div className="chips">
          {lesson.skillIds.map((s) => (
            <SkillChip key={s} id={s} mastery={mastery(progress, s)} />
          ))}
        </div>
      </header>
      <div className="objective">
        <div className="kicker">Objective</div>
        <p>{lesson.objective}</p>
      </div>
      {lesson.referenceNote && <div className="notice">📎 {lesson.referenceNote}</div>}
      {missingEq.length > 0 && (
        <div className="notice">
          🧰 This lesson uses: {missingEq.map((e) => EQUIPMENT_NAME[e] ?? e).join(', ')}, which isn't in your kit.
          {lesson.optional ? ' It is marked "nice to have", so skipping it never blocks your path.' : ' Update your kit in Settings if you have it.'}
        </div>
      )}
    </>
  );

  const pager = (
    <div className="pager">
      {prev ? (
        <a className="btn" href={href('lesson', prev.id)}>
          ← {prev.number} {prev.title}
        </a>
      ) : (
        <span />
      )}
      {next && (
        <a className="btn" href={href('lesson', next.id)}>
          {next.number} {next.title} →
        </a>
      )}
    </div>
  );

  if (lock.locked) {
    return (
      <div className="page lesson">
        {header}
        <div className="card locked-card">
          <h2>🔒 Not unlocked yet</h2>
          <p>On the guided path, this lesson opens once you’re at least practicing:</p>
          <ul>
            {lock.missingSkillIds.map((s) => {
              const t = teachers(s);
              return (
                <li key={s}>
                  <strong>{SKILL_BY_ID[s]?.name ?? s}</strong>
                  {t && (
                    <>
                      {' '}
                      — taught in <a href={href('lesson', t.id)}>{t.number} {t.title}</a>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="muted small">
            Want to browse freely? Switch the unlock mode to “Free browsing” in <a href={href('settings')}>Settings</a>.
          </p>
        </div>
        {pager}
      </div>
    );
  }

  if (!lesson.authored) {
    return (
      <div className="page lesson">
        {header}
        <div className="card">
          <h2>Lesson outline</h2>
          <p>
            The full lesson (why it matters, concept, step-by-step technique, pro tips, mistakes, drill, exam and checklist) is written in Phase 2.
          </p>
          {lesson.demo && (
            <p>
              <strong>Demonstration:</strong> {lesson.demo}
            </p>
          )}
          {lesson.prereqSkillIds.length > 0 && (
            <p className="muted small">Builds on: {lesson.prereqSkillIds.map((s) => SKILL_BY_ID[s]?.name ?? s).join(', ')}</p>
          )}
        </div>
        {pager}
      </div>
    );
  }

  return (
    <div className="page lesson">
      {header}

      <nav className="toc" aria-label="Lesson sections">
        {TOC.map(([a, t]) => (
          <a key={a} href={`#/lesson/${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(a)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>
            {t}
          </a>
        ))}
      </nav>

      {lp.status === 'not_started' && (
        <div className="card start-card">
          <p>
            Ready? Starting the lesson moves its skills to <em>Practicing</em> and unlocks what comes next.
          </p>
          <button className="btn primary" onClick={() => update((p) => startLesson(p, id))}>
            Start lesson
          </button>
        </div>
      )}

      {(id === '13.2' || id === '13.3') && (
        <div className="card start-card">
          <p>{id === '13.2' ? 'The capstone builder turns a theme or your ingredients into a full menu with a service plan.' : 'Service mode walks you through the dinner as a timed checklist.'}</p>
          <a className="btn primary" href={href('capstone')}>
            Open the capstone builder
          </a>
        </div>
      )}

      <Section id="why" title="Why it matters">
        <p className="lead">{lesson.why}</p>
      </Section>

      <Section id="concept" title="Concept">
        {lesson.concept.map((c, i) => (
          <p key={i}>{c}</p>
        ))}
      </Section>

      <Section id="technique" title="Technique">
        {lesson.technique.map((b, i) => (
          <div key={i} className="technique-block">
            {b.heading && <h3>{b.heading}</h3>}
            <ol className="steps">
              {b.steps.map((s, j) => (
                <li key={j}>{s}</li>
              ))}
            </ol>
          </div>
        ))}
      </Section>

      <Section id="tips" title="Pro tips">
        <ul className="tips">
          {lesson.proTips.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </Section>

      <Section id="mistakes" title="Common mistakes">
        <div className="mistakes">
          {lesson.commonMistakes.map((m, i) => (
            <div key={i} className="mistake">
              <div className="m-bad">
                <span aria-hidden>✗</span> {m.mistake}
              </div>
              <div className="m-fix">
                <span aria-hidden>✓</span> {m.fix}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="drill" title="Practice drill">
        <div className="card drill">{lesson.drill}</div>
      </Section>

      <Section id="exam" title="Skill check — the exam">
        <div className="card exam">
          <p className="standard">{lesson.skillCheck.standard}</p>
          <div className="pass-fail">
            <div>
              <strong>Pass:</strong> {lesson.skillCheck.pass}
            </div>
            <div>
              <strong>Not yet:</strong> {lesson.skillCheck.fail}
            </div>
          </div>
          {lp.exam === 'pass' ? (
            <div className="exam-result pass">
              ✓ Passed{lp.completedAt ? ` on ${new Date(lp.completedAt).toLocaleDateString()}` : ''}. Yes, Chef! Skills marked mastered.
              <button className="btn ghost small" onClick={() => update((p) => resetLesson(p, id))}>
                Redo lesson
              </button>
            </div>
          ) : (
            <>
              {lp.exam === 'fail' && (
                <div className="exam-result fail">Not yet. Run the drill again, note what to fix below, and retake the exam when you're ready.</div>
              )}
              {ticked < lp.checklist.length && (
                <p className="muted small">
                  {lp.checklist.length - ticked} checklist item{lp.checklist.length - ticked === 1 ? '' : 's'} still open. You can still pass if you’re testing out.
                </p>
              )}
              <div className="exam-actions">
                <button className="btn primary" onClick={() => update((p) => recordExam(p, id, 'pass'))}>
                  I passed
                </button>
                <button className="btn" onClick={() => update((p) => recordExam(p, id, 'fail'))}>
                  Not yet
                </button>
              </div>
            </>
          )}
        </div>
      </Section>

      <Section id="checklist" title={`Checklist (${ticked}/${lp.checklist.length})`}>
        <ul className="checklist">
          {lesson.checklist.map((c, i) => (
            <li key={i}>
              <label>
                <input type="checkbox" checked={lp.checklist[i]} onChange={() => update((p) => toggleChecklist(p, id, i))} />
                <span>{c}</span>
              </label>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="related" title="Related lessons">
        <ul className="related">
          {lesson.relatedLessonIds
            .map((r) => LESSON_BY_ID[r])
            .filter(Boolean)
            .map((r) => (
              <li key={r.id}>
                <a href={href('lesson', r.id)}>
                  <span className="lesson-num">{r.number}</span> {r.title}
                </a>
              </li>
            ))}
        </ul>
      </Section>

      <Section id="recipes" title="Demonstration">
        {lesson.demo && <p>{lesson.demo}</p>}
        {lesson.recipeIds.length > 0 && (
          <ul className="recipe-links">
            {lesson.recipeIds
              .map((r) => RECIPE_BY_ID[r])
              .filter(Boolean)
              .map((r) => (
                <li key={r.id}>
                  <a className="card recipe-link" href={href('recipe', r.id)}>
                    <strong>{r.name}</strong>
                    <span className="muted small">
                      {r.cuisine} · {r.difficulty} · {minutes(r.timeMinutes)}
                    </span>
                  </a>
                </li>
              ))}
          </ul>
        )}
      </Section>

      <Section id="notes" title="Your notes">
        <textarea
          className="notes"
          rows={6}
          placeholder="What worked, what to fix next time, timings on your stove…"
          value={lp.notes}
          onChange={(e) => {
            const v = e.target.value;
            update((p) => setNotes(p, id, v));
          }}
        />
        <p className="muted small">Saved on this device as you type.</p>
      </Section>

      {pager}
    </div>
  );
}
