import { Bookmark, Calculator, ChevronRight, Lightbulb, Play, Wrench } from 'lucide-react';
import { SessionHistory } from '../components/SessionHistory';
import { SectionHead } from '../components/ui';
import { SurveySheet } from '../components/SurveySheet';
import { QUESTIONS, questionsForExam } from '../data/catalog';
import { TOPICS } from '../data/packs';
import { dueCount, missedCount, trackProgress } from '../lib/engine';
import { isDue } from '../lib/srs';
import { savedQuestions } from '../lib/study';
import type { Page, StartSession } from '../navigation';
import type { ExamId } from '../types';

const EXAM_DETAIL: Record<ExamId | 'all', string> = {
  fs: 'NCEES FS. Closed book, 6 hours, FS Reference Handbook.',
  ps: 'NCEES PS. Closed book, 7 hours, PS Reference Handbook.',
  or: 'Oregon PLS. OSBEELS exam, open book, 4\u00a0hours. Statutes and OCRS.',
  all: 'FS, PS, and Oregon PLS in one review queue.',
};

function topicStats(examId: ExamId | 'all') {
  const progress = trackProgress(examId);
  return TOPICS.filter((t) => examId === 'all' || t.examId === examId)
    .map((topic) => {
      const questions = QUESTIONS.filter((q) => q.topicId === topic.id);
      const rows = questions.map((q) => progress.find((p) => p.questionId === q.id)).filter((p) => p !== undefined);
      const attempts = rows.reduce((sum, row) => sum + row.attempts, 0);
      const correct = rows.reduce((sum, row) => sum + row.correct, 0);
      return { topic, questions: questions.length, attempts, pct: attempts ? Math.round((correct / attempts) * 100) : null };
    })
    .filter((row) => row.questions > 0);
}

export function Dashboard({ examId, name, onStart, onNavigate }: {
  examId: ExamId | 'all';
  name: string;
  onStart: StartSession;
  onNavigate: (page: Page) => void;
}) {
  const due = dueCount(examId);
  const missed = missedCount(examId);
  const count = questionsForExam(examId).length;
  const progress = trackProgress(examId);
  const attempts = progress.reduce((sum, p) => sum + p.attempts, 0);
  const correct = progress.reduce((sum, p) => sum + p.correct, 0);
  const mastered = progress.filter((p) => p.repetitions >= 2 && !p.missed).length;
  const saved = savedQuestions().map((q) => q.id);
  const queue = progress.filter((p) => isDue(p.dueAt)).slice(0, 5);

  const figures = [
    { label: 'Accuracy', value: attempts ? `${Math.round((correct / attempts) * 100)}%` : '—' },
    { label: 'Mastered', value: `${mastered}/${count}` },
    { label: 'Due for review', value: due },
    { label: 'Missed, still open', value: missed },
    { label: 'Questions', value: count },
  ];

  const tools = [
    ...(saved.length ? [{
      label: `Drill saved questions (${saved.length})`,
      icon: <Bookmark />,
      go: () => onStart('saved', saved.length, false, undefined, undefined, saved),
    }] : []),
    { label: `Mistake Clinic (${missed})`, icon: <Wrench />, go: () => onStart('clinic', 8) },
    { label: 'Guided walkthroughs', icon: <Lightbulb />, go: () => onStart('guided', 6) },
    { label: 'Calculator lab', icon: <Calculator />, go: () => onNavigate('calculator') },
  ];

  return (
    <div className="stack">
      <section className="sheet spread">
        <div className="spread-text">
          <h1>Welcome back, <span>{name || 'Surveyor'}</span></h1>
          <p>{EXAM_DETAIL[examId]}</p>
          <button className="btn primary large" onClick={() => onStart('mcq', 5)}>
            <Play aria-hidden="true" /> Quick Practice
          </button>
        </div>
        <SurveySheet />
      </section>

      <dl className="figures">
        {figures.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="columns">
        <section>
          <SectionHead title="Topic proficiency" />
          <table className="ledger">
            <thead>
              <tr>
                <th scope="col">Topic</th>
                <th scope="col" className="n wide">Questions</th>
                <th scope="col" className="n wide">Attempts</th>
                <th scope="col" className="meter-col">Accuracy</th>
              </tr>
            </thead>
            <tbody>
              {topicStats(examId).map((row) => (
                <tr key={row.topic.id}>
                  <th scope="row">{row.topic.name}</th>
                  <td className="n wide">{row.questions}</td>
                  <td className="n wide">{row.attempts}</td>
                  <td className="meter-col">
                    {row.pct === null ? (
                      <span className="muted">Not started</span>
                    ) : (
                      <span className="meter-cell">
                        <span className="meter" aria-hidden="true"><span style={{ width: `${row.pct}%` }} /></span>
                        <span className="num">{row.pct}%</span>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div className="stack">
          <section>
            <SectionHead
              title="Review queue"
              action={<button className="btn" onClick={() => onStart('review', 8)}>Review due items ({due})</button>}
            />
            {queue.length === 0 ? (
              <p className="empty">Nothing is due yet. A short practice set will start the review schedule.</p>
            ) : (
              <ul className="rows">
                {queue.map((item) => (
                  <li key={`${item.examId}-${item.questionId}`}>
                    {QUESTIONS.find((q) => q.id === item.questionId)?.prompt}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <SectionHead title="Study tools" />
            <ul className="rows actions">
              {tools.map((tool) => (
                <li key={tool.label}>
                  <button className="row-btn" onClick={tool.go}>
                    {tool.icon}
                    <span>{tool.label}</span>
                    <ChevronRight className="go" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <SessionHistory onStart={onStart} />
    </div>
  );
}
