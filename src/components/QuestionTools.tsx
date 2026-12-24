import { Bookmark, MessageSquareWarning } from 'lucide-react';
import { useState } from 'react';
import { isSaved, openReports, toggleSaved } from '../lib/study';
import { useStorage } from '../lib/useStorage';
import type { Question } from '../types';
import { FlagDialog } from './FlagDialog';

/** Save and Flag issue. `context` tells rows of the same buttons apart for a screen reader. */
export function QuestionTools({ question, context }: { question: Question; context?: string }) {
  useStorage();
  const [flagging, setFlagging] = useState(false);
  const saved = isSaved(question.id);
  const flagged = openReports().some((report) => report.questionId === question.id);
  const name = (label: string) => (context ? `${label}: ${context}` : undefined);
  const saveLabel = saved ? 'Saved' : 'Save';
  const flagLabel = flagged ? 'Issue flagged' : 'Flag issue';

  return (
    <div className="question-tools">
      <button
        type="button"
        className={`btn ghost ${saved ? 'save-on' : ''}`}
        aria-pressed={saved}
        aria-label={name(saveLabel)}
        title={saved ? 'Remove from saved questions' : 'Save this question to drill later'}
        onClick={() => toggleSaved(question.id)}
      >
        <Bookmark aria-hidden="true" /> {saveLabel}
      </button>
      <button
        type="button"
        className={`btn ghost ${flagged ? 'issue-on' : ''}`}
        aria-haspopup="dialog"
        aria-label={name(flagLabel)}
        onClick={() => setFlagging(true)}
      >
        <MessageSquareWarning aria-hidden="true" /> {flagLabel}
      </button>
      {flagging && <FlagDialog question={question} onClose={() => setFlagging(false)} />}
    </div>
  );
}
