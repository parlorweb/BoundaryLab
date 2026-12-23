import { RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { PageHeader } from '../components/ui';
import { DECISION_TREES } from '../data/trees';
import type { ExamId } from '../types';

export function Techniques({ examId }: { examId: ExamId | 'all' }) {
  const trees = DECISION_TREES.filter((t) => examId === 'all' || t.examIds.includes(examId));
  const [treeId, setTreeId] = useState(trees[0]?.id);
  const tree = trees.find((t) => t.id === treeId) ?? trees[0];
  const [path, setPath] = useState<string[]>(tree ? [tree.startId] : []);
  if (!tree) return <PageHeader title="Decision trees">No trees for this track.</PageHeader>;

  const go = (id: string) => setPath((current) => [...current, id]);

  return (
    <div className="stack">
      <PageHeader title="Decision trees">Work the questions in the order the rule asks them.</PageHeader>
      <div className="tree-layout">
        <ul className="rows actions tree-list" aria-label="Decision trees">
          {trees.map((t) => (
            <li key={t.id}>
              <button
                className="row-btn"
                aria-pressed={t.id === tree.id}
                onClick={() => { setTreeId(t.id); setPath([t.startId]); }}
              >
                <span>{t.title}</span>
              </button>
            </li>
          ))}
        </ul>
        <section className="sheet tree">
          <div className="section-head">
            <div>
              <h2>{tree.title}</h2>
              <p className="muted">{tree.summary}</p>
            </div>
            <button className="btn" onClick={() => setPath([tree.startId])} disabled={path.length === 1}>
              <RotateCcw aria-hidden="true" /> Restart
            </button>
          </div>
          <ol className="tree-path" aria-live="polite">
            {path.map((id, i) => {
              const step = tree.nodes.find((n) => n.id === id);
              if (!step) return null;
              const current = i === path.length - 1;
              const answer = current ? null : path[i + 1] === step.yes ? 'Yes' : 'No';
              return (
                <li key={`${id}-${i}`} className={step.result ? 'result' : current ? 'current' : 'done'}>
                  <h3>{step.prompt}</h3>
                  {answer && <p className="tree-answer">{answer}</p>}
                  {step.result && <p>{step.result}</p>}
                  {current && !step.result && (
                    <div className="btn-row">
                      {step.yes && <button className="btn primary" onClick={() => go(step.yes!)}>Yes</button>}
                      {step.no && <button className="btn" onClick={() => go(step.no!)}>No</button>}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </div>
  );
}
