export interface SrsState {
  ease: number;
  intervalDays: number;
  repetitions: number;
  dueAt: string;
}

export function qualityFromAnswer(isCorrect: boolean, confidence: number): number {
  const conf = Math.min(5, Math.max(1, Math.round(confidence)));
  if (!isCorrect) return conf >= 4 ? 1 : 2;
  if (conf <= 2) return 3;
  if (conf === 3) return 4;
  return 5;
}

export function scheduleSm2(prev: SrsState | null, quality: number, now = new Date()): SrsState {
  const q = Math.min(5, Math.max(0, quality));
  let ease = prev?.ease ?? 2.5;
  let repetitions = prev?.repetitions ?? 0;
  let intervalDays = prev?.intervalDays ?? 0;

  if (q < 3) {
    repetitions = 0;
    intervalDays = 1;
  } else {
    if (repetitions === 0) intervalDays = 1;
    else if (repetitions === 1) intervalDays = 6;
    else intervalDays = Math.max(1, Math.round(intervalDays * ease));
    repetitions += 1;
  }

  ease = ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (ease < 1.3) ease = 1.3;

  const due = new Date(now);
  due.setDate(due.getDate() + intervalDays);
  return {
    ease: Number(ease.toFixed(3)),
    intervalDays,
    repetitions,
    dueAt: due.toISOString(),
  };
}

export function isDue(dueAt: string, now = new Date()): boolean {
  return new Date(dueAt).getTime() <= now.getTime();
}

export function leitnerBox(repetitions: number, lastCorrect: boolean): number {
  if (!lastCorrect) return 1;
  return Math.min(5, Math.max(1, repetitions));
}
