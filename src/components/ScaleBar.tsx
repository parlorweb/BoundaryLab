import type { Question } from '../types';

/** Quiz progress drawn as a map scale: one division per question. */
export function ScaleBar({ questions, index, results, flagged }: {
  questions: Question[];
  index: number;
  results: Record<string, boolean>;
  flagged: string[];
}) {
  return (
    <div
      className="scale-bar"
      role="progressbar"
      aria-label="Progress through this set"
      aria-valuemin={1}
      aria-valuemax={questions.length}
      aria-valuenow={index + 1}
      aria-valuetext={`Question ${index + 1} of ${questions.length}`}
    >
      {questions.map((q, i) => {
        const result = results[q.id];
        const state = result === true ? 'right' : result === false ? 'wrong' : '';
        return (
          <span
            key={q.id}
            className={`${state} ${i === index ? 'current' : ''} ${flagged.includes(q.id) ? 'flagged' : ''}`}
          />
        );
      })}
    </div>
  );
}
