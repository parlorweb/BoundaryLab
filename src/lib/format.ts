/** 192 is "3:12"; an hour or more is "1:02:05". */
export function formatDuration(seconds: number): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const [h, m, s] = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60];
  return h ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

/** Date and time in the reader's own format. The year appears only when it is not this one. */
export function formatWhen(iso: string, now = new Date()): string {
  const date = new Date(iso);
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() === now.getFullYear() ? undefined : 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function percent(correct: number, total: number): string {
  return total ? `${Math.round((correct / total) * 100)}%` : '—';
}
