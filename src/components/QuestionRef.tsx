import { topicName } from '../data/catalog';
import { examLabel } from '../data/labels';
import { citationOf } from '../lib/study';
import type { Question } from '../types';

/** Where a question belongs, in one line: exam, topic, controlling authority. */
export function QuestionRef({ question }: { question: Question }) {
  const citation = citationOf(question);
  return (
    <p className="question-ref">
      {question.examIds.map((id) => <span className="tag" key={id}>{examLabel(id)}</span>)}
      <span>{topicName(question.topicId)}</span>
      {citation && <span className="cite">{citation}</span>}
    </p>
  );
}
