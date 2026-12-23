import { ChevronRight, Play, Timer } from 'lucide-react';
import { PageHeader } from '../components/ui';
import { questionsForExam } from '../data/catalog';
import { EXAM_PACKS, TOPICS } from '../data/packs';
import type { StartSession } from '../navigation';

export function Tracks({ onStart }: { onStart: StartSession }) {
  return (
    <div className="stack">
      <PageHeader title="Exam tracks">Practice a whole exam, sit a timed mock, or work one topic at a time.</PageHeader>
      {EXAM_PACKS.map((pack) => (
        <section className="sheet track" key={pack.id}>
          <div className="track-about">
            <h2>{pack.fullName}</h2>
            <p className="muted">{pack.description}</p>
            <dl className="facts">
              <div><dt>Format</dt><dd>{pack.openBook ? 'Open book' : 'Closed book'}</dd></div>
              <div><dt>Exam time</dt><dd className="num">{pack.durationMin} min</dd></div>
              <div><dt>In this bank</dt><dd className="num">{questionsForExam(pack.id).length} questions</dd></div>
            </dl>
            <div className="btn-row">
              <button className="btn primary" onClick={() => onStart('mcq', 10, false, undefined, pack.id)}>
                <Play aria-hidden="true" /> Practice {pack.name}
              </button>
              <button className="btn" onClick={() => onStart('mock', pack.id === 'or' ? 20 : 25, true, undefined, pack.id)}>
                <Timer aria-hidden="true" /> Timed mock
              </button>
            </div>
          </div>
          <ul className="rows actions">
            {TOPICS.filter((t) => t.examId === pack.id).map((topic) => (
              <li key={topic.id}>
                <button className="row-btn" onClick={() => onStart('mcq', 8, false, topic.id, pack.id)}>
                  <span>
                    <strong>{topic.name}</strong>
                    <span className="muted">{topic.description}</span>
                  </span>
                  <ChevronRight className="go" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
