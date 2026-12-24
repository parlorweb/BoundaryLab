import { RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { topicName } from '../data/catalog';
import { examLabel, modeLabel } from '../data/labels';
import { formatDuration, formatWhen, percent } from '../lib/format';
import { Storage } from '../lib/storage';
import { questionsById } from '../lib/study';
import { useStorage } from '../lib/useStorage';
import type { StartSession } from '../navigation';
import type { SessionRecord } from '../types';
import { SectionHead } from './ui';

const RECENT = 5;

export function SessionHistory({ onStart }: { onStart: StartSession }) {
  useStorage();
  const [all, setAll] = useState(false);
  const sessions = Storage.getSessions();
  return (
    <section>
      <SectionHead
        title="Session history"
        action={sessions.length > RECENT && (
          <button className="btn ghost" aria-expanded={all} onClick={() => setAll(!all)}>
            {all ? 'Show recent' : `Show all ${sessions.length}`}
          </button>
        )}
      />
      {sessions.length === 0 ? (
        <p className="empty">No finished sessions yet. Answer every question in a set and its score will be listed here.</p>
      ) : (
        <ul className="rows">
          {(all ? sessions : sessions.slice(0, RECENT)).map((session) => <SessionRow key={session.id} session={session} onStart={onStart} />)}
        </ul>
      )}
    </section>
  );
}

function SessionRow({ session, onStart }: { session: SessionRecord; onStart: StartSession }) {
  const { mode, examId, topicId, startedAt, durationSeconds, total, correct } = session;
  const missed = questionsById(session.missedQuestionIds ?? []).map((q) => q.id);
  const when = formatWhen(startedAt);
  return (
    <li className="record-row history-row">
      <div>
        <p className="row-title">{modeLabel(mode)}</p>
        <p className="question-ref">
          <span className="tag">{examLabel(examId)}</span>
          {topicId && <span>{topicName(topicId)}</span>}
          <time dateTime={startedAt}>{when}</time>
        </p>
      </div>
      <dl className="record-figures">
        <div><dt>Score</dt><dd>{correct}/{total} <span>{percent(correct, total)}</span></dd></div>
        <div><dt>Time</dt><dd>{durationSeconds === undefined ? '—' : formatDuration(durationSeconds)}</dd></div>
      </dl>
      {missed.length > 0 && (
        <button
          className="btn"
          aria-label={`Drill missed (${missed.length}): ${modeLabel(mode)}, ${when}`}
          onClick={() => onStart('missed', missed.length, false, undefined, examId, missed)}
        >
          <RotateCcw aria-hidden="true" /> Drill missed ({missed.length})
        </button>
      )}
    </li>
  );
}
