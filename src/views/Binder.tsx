import { ExternalLink, Wrench } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PageHeader, SectionHead } from '../components/ui';
import { AUTHORITIES } from '../data/authorities';
import { QUESTIONS, RESOURCES, topicName } from '../data/catalog';
import { trackProgress } from '../lib/engine';
import { Storage } from '../lib/storage';
import type { StartSession } from '../navigation';
import type { BinderEntry, ExamId } from '../types';

export function Binder({ examId, onStart }: { examId: ExamId | 'all'; onStart: StartSession }) {
  const [binder, setBinder] = useState(() => Storage.getBinder());
  useEffect(() => Storage.subscribe((change) => {
    if (change === 'replace') setBinder(Storage.getBinder());
  }), []);
  const inTrack = (ids: ExamId[]) => examId === 'all' || ids.includes(examId);
  const weak = trackProgress(examId).filter((p) => p.missed);
  const resources = RESOURCES.filter((r) => inTrack(r.examIds));
  const shelves = [...new Set(resources.map((r) => r.category))];

  const update = (id: string, patch: Partial<BinderEntry>) => {
    const entry = binder[id] ?? { authorityId: id, binder: '', tab: '', notes: '' };
    const next = { ...binder, [id]: { ...entry, ...patch } };
    setBinder(next);
    Storage.saveBinder(next);
  };

  return (
    <div className="stack">
      <PageHeader title="Binder and weak spots">Know where each authority sits, and which questions still beat you.</PageHeader>

      <section>
        <SectionHead title="Binder crosswalk" note="Record the physical binder and tab you will actually grab on exam day." />
        <div className="binder-head" aria-hidden="true"><span>Authority</span><span>Binder</span><span>Tab</span></div>
        <ul className="rows binder">
          {AUTHORITIES.filter((a) => inTrack(a.examIds)).map((a) => (
            <li key={a.id}>
              <div>
                <strong>{a.label}</strong>
                <span className="cite">{a.citation}</span>
                <span className="muted">{a.where}</span>
              </div>
              <label className="field">
                <span>Binder</span>
                <input aria-label={`Binder for ${a.label}`} value={binder[a.id]?.binder ?? ''} onChange={(e) => update(a.id, { binder: e.target.value })} />
              </label>
              <label className="field">
                <span>Tab</span>
                <input aria-label={`Tab for ${a.label}`} value={binder[a.id]?.tab ?? ''} onChange={(e) => update(a.id, { tab: e.target.value })} />
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <SectionHead
          title="Weak spots"
          note={<><span className="num">{weak.length}</span> open {weak.length === 1 ? 'miss' : 'misses'}</>}
          action={<button className="btn primary" onClick={() => onStart('clinic', 8)}><Wrench aria-hidden="true" /> Open Mistake Clinic</button>}
        />
        {weak.length === 0 ? (
          <p className="empty">No open misses yet. Missed questions will collect here for review.</p>
        ) : (
          <ul className="rows">
            {weak.slice(0, 8).map((p) => {
              const q = QUESTIONS.find((item) => item.id === p.questionId);
              return (
                <li key={`${p.examId}-${p.questionId}`}>
                  {q?.prompt}
                  {q && <span className="muted">{topicName(q.topicId)}</span>}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section>
        <SectionHead title="Reference shelf" note="Statutes, manuals, and guides for the selected exam track." />
        <div className="shelves">
          {shelves.map((category, i) => {
            const items = resources.filter((r) => r.category === category);
            return (
              <details key={category} open={i < 2}>
                <summary><span>{category}</span> <span className="num muted">{items.length}</span></summary>
                <ul className="rows">
                  {items.map((r) => (
                    <li key={r.id}>
                      {r.url === '#' ? (
                        <strong>{r.title}</strong>
                      ) : (
                        <a href={r.url} target="_blank" rel="noreferrer">{r.title} <ExternalLink aria-label="(opens in a new tab)" /></a>
                      )}
                      <span className="muted">{r.description}</span>
                    </li>
                  ))}
                </ul>
              </details>
            );
          })}
        </div>
      </section>
    </div>
  );
}
