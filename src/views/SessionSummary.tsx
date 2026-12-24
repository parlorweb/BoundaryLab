import { Check, Minus, RotateCcw, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { QuestionRef } from '../components/QuestionRef';
import { QuestionTools } from '../components/QuestionTools';
import { SectionHead } from '../components/ui';
import { topicName } from '../data/catalog';
import { examLabel, modeLabel } from '../data/labels';
import { formatDuration, percent } from '../lib/format';
import type { StartSession } from '../navigation';
import type { Question, SessionRecord } from '../types';

/** The score and every question in the set. `record` is null when time ran out before anything was answered. */
export function SessionSummary({ timeUp, record, questions, results, onStart, onExit }: {
  timeUp: boolean;
  record: SessionRecord | null;
  questions: Question[];
  results: Record<string, boolean>;
  onStart: StartSession;
  onExit: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, []);

  const missed = record?.missedQuestionIds ?? [];
  const blanks = questions.length - Object.keys(results).length;

  return (
    <div className="stack">
      <section className="sheet notice">
        <h1 ref={heading} tabIndex={-1}>{timeUp ? 'Time is up' : 'Session complete'}</h1>
        {record ? (
          <>
            <p className="muted">
              {modeLabel(record.mode)}, {examLabel(record.examId)}{record.topicId && `, ${topicName(record.topicId)}`}.
              {blanks > 0 && ` ${blanks} left blank, counted as missed.`}
            </p>
            <dl className="record-figures large">
              <div><dt>Score</dt><dd>{record.correct}/{record.total}</dd></div>
              <div><dt>Accuracy</dt><dd>{percent(record.correct, record.total)}</dd></div>
              <div><dt>Time</dt><dd>{formatDuration(record.durationSeconds ?? 0)}</dd></div>
            </dl>
          </>
        ) : (
          <p className="muted">No questions were answered, so this session was not added to your history.</p>
        )}
        <div className="btn-row">
          {record && missed.length > 0 && (
            <button className="btn primary" onClick={() => onStart('missed', missed.length, false, undefined, record.examId, missed)}>
              <RotateCcw aria-hidden="true" /> Drill missed ({missed.length})
            </button>
          )}
          <button className={`btn ${missed.length ? '' : 'primary'}`} onClick={onExit}>Back to dashboard</button>
        </div>
      </section>

      <section>
        <SectionHead title="Questions in this set" />
        <ol className="rows">
          {questions.map((q, i) => (
            <li className="record-row" key={q.id}>
              <div>
                <Mark result={results[q.id]} />
                <p className="clamp">{q.prompt}</p>
                <QuestionRef question={q} />
              </div>
              <QuestionTools question={q} context={`question ${i + 1}`} />
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

function Mark({ result }: { result: boolean | undefined }) {
  if (result === undefined) return <p className="message"><Minus aria-hidden="true" /> Not answered</p>;
  return result
    ? <p className="message ok"><Check aria-hidden="true" /> Correct</p>
    : <p className="message bad"><X aria-hidden="true" /> Missed</p>;
}
