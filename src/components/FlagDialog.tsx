import { useId, useRef, useState, type FormEvent } from 'react';
import { reasonLabel, REASONS } from '../data/labels';
import { openReports, reportQuestion } from '../lib/study';
import type { Question, ReportReason } from '../types';
import { Dialog } from './Dialog';

const NOTE_LIMIT = 500;

export function FlagDialog({ question, onClose }: { question: Question; onClose: () => void }) {
  const [reason, setReason] = useState<ReportReason | ''>('');
  const [note, setNote] = useState('');
  const [missing, setMissing] = useState(false);
  const select = useRef<HTMLSelectElement>(null);
  const id = useId();
  const earlier = openReports().filter((report) => report.questionId === question.id);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!reason) {
      setMissing(true);
      select.current?.focus();
      return;
    }
    reportQuestion(question.id, reason, note);
    onClose();
  };

  return (
    <Dialog title="Flag an issue" onClose={onClose}>
      <p className="clamp">{question.prompt}</p>
      {earlier.length > 0 && (
        <p className="muted">Already flagged: {earlier.map((report) => reasonLabel(report.reason)).join(', ')}. This adds another flag.</p>
      )}
      <form className="dialog-form" noValidate onSubmit={submit}>
        <div className="field">
          <label htmlFor={`${id}-reason`}>What is wrong?</label>
          <select
            ref={select}
            id={`${id}-reason`}
            value={reason}
            aria-invalid={missing || undefined}
            aria-describedby={missing ? `${id}-error` : undefined}
            onChange={(event) => { setReason(event.target.value as ReportReason); setMissing(false); }}
          >
            <option value="" disabled>Choose an issue</option>
            {REASONS.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
          </select>
          {missing && <span id={`${id}-error`} className="field-error">Choose what is wrong.</span>}
        </div>
        <label className="field">
          Note (optional)
          <textarea rows={3} maxLength={NOTE_LIMIT} value={note} onChange={(event) => setNote(event.target.value)} />
        </label>
        <p className="muted">Kept with your study data. Settings lists your flags and copies them as text to send on.</p>
        <div className="btn-row">
          <button type="submit" className="btn primary">Flag issue</button>
          <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </Dialog>
  );
}
