import { Check, X } from 'lucide-react';
import type { ReactNode } from 'react';

export function AnswerRow({ letter, children, selected, struck, revealed, correct, onSelect, onStrike }: {
  letter: string;
  children: ReactNode;
  selected: boolean;
  struck: boolean;
  revealed: boolean;
  correct: boolean;
  onSelect: () => void;
  onStrike: () => void;
}) {
  const wrong = revealed && selected && !correct;
  const state = [
    selected && 'selected',
    struck && 'struck',
    revealed && 'revealed',
    revealed && correct && 'correct',
    wrong && 'wrong',
  ].filter(Boolean).join(' ');

  return (
    <div className={`choice-row ${state}`}>
      <button
        type="button"
        className={`choice ${state}`}
        aria-pressed={selected}
        aria-disabled={revealed || undefined}
        onClick={() => { if (!revealed) onSelect(); }}
      >
        <span className="letter">{letter}</span>{' '}
        <span className="choice-text">{children}</span>
      </button>
      {!revealed && (
        <button
          type="button"
          className="strike-btn"
          aria-label={`Strike through choice ${letter}`}
          aria-pressed={struck}
          title={struck ? 'Restore this answer' : 'Rule out this answer'}
          onClick={onStrike}
        >
          <X aria-hidden="true" />
        </button>
      )}
      {revealed && correct && <span className="choice-verdict"><Check aria-hidden="true" /> Correct answer</span>}
      {wrong && <span className="choice-verdict"><X aria-hidden="true" /> Your answer</span>}
    </div>
  );
}
