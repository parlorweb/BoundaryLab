import { AlertTriangle, Calculator, ClipboardList, Layers, Lightbulb, Search, Timer, Wrench } from 'lucide-react';
import type { ReactNode } from 'react';
import { PageHeader } from '../components/ui';
import { selectQuestions } from '../lib/engine';
import type { StartSession } from '../navigation';
import type { DrillMode, ExamId } from '../types';

interface Mode {
  mode: DrillMode;
  label: string;
  count: number;
  minutes?: number;
  blurb: string;
  icon: ReactNode;
}

const GROUPS: { title: string; modes: Mode[] }[] = [
  {
    title: 'Practice',
    modes: [
      { mode: 'mcq', label: 'Multiple Choice', count: 10, blurb: 'Standard exam-style questions with worked solutions.', icon: <ClipboardList /> },
      { mode: 'guided', label: 'Guided Step-by-Step', count: 6, blurb: 'Unlock one hint or step at a time before you answer.', icon: <Lightbulb /> },
      { mode: 'interleaved', label: '15-minute Focused Set', count: 12, blurb: 'Mixed topics so you practice choosing the method.', icon: <Layers /> },
    ],
  },
  {
    title: 'Against the clock',
    modes: [
      { mode: 'lookup', label: 'Timed Authority Lookup', count: 6, minutes: 8, blurb: 'Find the ORS, OAR, BLM, or handbook citation fast.', icon: <Search /> },
      { mode: 'mock', label: 'Full Timed Mock Exam', count: 20, minutes: 45, blurb: 'Pacing, flags, and strike-through elimination.', icon: <Timer /> },
    ],
  },
  {
    title: 'Targeted drills',
    modes: [
      { mode: 'trap', label: 'Trap Spotter', count: 6, blurb: 'Name the mistake people make before you compute.', icon: <AlertTriangle /> },
      { mode: 'calc', label: 'Calculator Speed Drill', count: 6, blurb: 'Compute, then check the keystrokes for your calculator.', icon: <Calculator /> },
      { mode: 'clinic', label: 'Mistake Clinic', count: 8, blurb: 'Only questions you missed or still find shaky.', icon: <Wrench /> },
    ],
  },
];

export function QuizCenter({ examId, onStart }: { examId: ExamId | 'all'; onStart: StartSession }) {
  return (
    <div className="stack">
      <PageHeader title="Quiz center">Eight ways to work the same bank. Hints and strike-outs are available in all of them.</PageHeader>
      {GROUPS.map((group) => (
        <section key={group.title}>
          <h2 className="group-title">{group.title}</h2>
          <ul className="rows modes">
            {group.modes.map((m) => {
              const available = selectQuestions({ examId, mode: m.mode, count: m.count }).length;
              const verb = m.minutes ? 'Start timed' : 'Start';
              return (
                <li className="mode-row" key={m.mode}>
                  {m.icon}
                  <div>
                    <h3>{m.label}</h3>
                    <p className="muted">{m.blurb}</p>
                  </div>
                  <p className="mode-figures">
                    <span className="num">{available} {available === 1 ? 'question' : 'questions'}</span>
                    <span className={m.minutes ? 'num' : undefined}>{m.minutes ? `${m.minutes} min` : 'Untimed'}</span>
                  </p>
                  <button
                    className={`btn ${m.mode === 'mcq' ? 'primary' : ''}`}
                    aria-label={`${verb}: ${m.label}`}
                    onClick={() => onStart(m.mode, m.count, Boolean(m.minutes))}
                  >
                    {verb}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
