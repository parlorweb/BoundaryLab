import { Play } from 'lucide-react';
import { useRef } from 'react';
import { savedQuestions, toggleSaved } from '../lib/study';
import { useStorage } from '../lib/useStorage';
import type { StartSession } from '../navigation';
import { QuestionRef } from './QuestionRef';
import { SectionHead } from './ui';

export function SavedQuestions({ onStart }: { onStart: StartSession }) {
  useStorage();
  const section = useRef<HTMLElement>(null);
  const saved = savedQuestions();
  const ids = saved.map((q) => q.id);

  const remove = (id: string) => {
    toggleSaved(id);
    // The pressed button is about to go, and focus with it.
    section.current?.focus();
  };

  return (
    <section ref={section} tabIndex={-1} aria-label="Saved questions">
      <SectionHead
        title="Saved questions"
        note={saved.length > 0 ? 'From every track, whichever one is selected.' : undefined}
        action={saved.length > 0 && (
          <button className="btn" onClick={() => onStart('saved', ids.length, false, undefined, undefined, ids)}>
            <Play aria-hidden="true" /> Drill Saved Questions ({ids.length})
          </button>
        )}
      />
      {saved.length === 0 ? (
        <p className="empty">Nothing saved yet. Press Save on any question and it will collect here to drill.</p>
      ) : (
        <ul className="rows">
          {saved.map((q) => (
            <li className="record-row" key={q.id}>
              <div>
                <p className="clamp">{q.prompt}</p>
                <QuestionRef question={q} />
              </div>
              <button className="btn ghost" aria-label={`Remove from saved: ${q.prompt}`} onClick={() => remove(q.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
