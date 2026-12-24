import { Check, Copy, TriangleAlert } from 'lucide-react';
import { useRef, useState } from 'react';
import { questionById } from '../data/catalog';
import { reasonLabel } from '../data/labels';
import { formatWhen } from '../lib/format';
import { openReports, reportSummary, resolveReport } from '../lib/study';
import { useStorage } from '../lib/useStorage';
import { QuestionRef } from './QuestionRef';
import { SectionHead } from './ui';

export function FlaggedQuestions() {
  useStorage();
  const section = useRef<HTMLElement>(null);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);
  const reports = openReports();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(reportSummary(reports));
      setResult({ ok: true, text: `Copied ${reports.length} ${reports.length === 1 ? 'flag' : 'flags'} as plain text.` });
    } catch {
      setResult({ ok: false, text: 'This browser blocked copying. Allow clipboard access for this site and try again.' });
    }
  };

  const resolve = (id: string) => {
    resolveReport(id);
    setResult(null);
    // The pressed button is about to go, and focus with it.
    section.current?.focus();
  };

  return (
    <section ref={section} tabIndex={-1} aria-label="Flagged questions">
      <SectionHead
        title="Flagged questions"
        action={reports.length > 0 && <button className="btn" onClick={() => void copy()}><Copy aria-hidden="true" /> Copy report</button>}
      />
      {reports.length === 0 ? (
        <p className="empty">No open flags. Press Flag issue on a question that looks wrong and it will be listed here.</p>
      ) : (
        <ul className="rows">
          {reports.map((report) => {
            const question = questionById(report.questionId);
            const prompt = question?.prompt ?? `Question ${report.questionId} is no longer in the bank.`;
            return (
              <li className="record-row" key={report.id}>
                <div>
                  <p className="row-title">{reasonLabel(report.reason)}</p>
                  {report.note && <p>{report.note}</p>}
                  <p className="clamp muted">{prompt}</p>
                  {question && <QuestionRef question={question} />}
                  <p className="question-ref"><time dateTime={report.createdAt}>{formatWhen(report.createdAt)}</time></p>
                </div>
                <button className="btn ghost" aria-label={`Resolve: ${reasonLabel(report.reason)}, ${prompt}`} onClick={() => resolve(report.id)}>
                  <Check aria-hidden="true" /> Resolve
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {reports.length > 0 && (
        <div role="status">
          {result && (
            <p className={`message ${result.ok ? 'ok' : 'bad'}`}>
              {result.ok ? <Check aria-hidden="true" /> : <TriangleAlert aria-hidden="true" />} {result.text}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
