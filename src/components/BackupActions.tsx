import { Check, Download, TriangleAlert, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import { downloadBackup, importBackup, type ImportResult } from '../lib/backup';

function summary({ found, updated }: ImportResult): string {
  if (found === 0) return 'Imported. The backup had no answered questions; its binder and settings were merged.';
  const records = `${found} answered ${found === 1 ? 'question' : 'questions'}`;
  if (updated === 0) return `Imported. This browser was already up to date with all ${records} in the backup.`;
  return `Imported. ${updated} of ${records} in the backup ${updated === 1 ? 'was' : 'were'} new or further along.`;
}

export function BackupActions() {
  const file = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);

  const read = async (input: HTMLInputElement) => {
    const chosen = input.files?.[0];
    if (!chosen) return;
    try {
      setResult({ ok: true, text: summary(importBackup(await chosen.text())) });
    } catch (error) {
      setResult({ ok: false, text: error instanceof Error ? error.message : 'That file could not be read.' });
    }
    // Lets the same file be chosen again.
    input.value = '';
  };

  return (
    <div className="backup">
      <div className="btn-row">
        <button type="button" className="btn" onClick={() => { downloadBackup(); setResult({ ok: true, text: 'Backup saved to your downloads.' }); }}>
          <Download aria-hidden="true" /> Export progress (.json)
        </button>
        <button type="button" className="btn" onClick={() => file.current?.click()}>
          <Upload aria-hidden="true" /> Import progress (.json)
        </button>
        <input ref={file} type="file" accept="application/json,.json" aria-label="Backup file" hidden onChange={(e) => void read(e.currentTarget)} />
      </div>
      <div role="status">
        {result && (
          <p className={`message ${result.ok ? 'ok' : 'bad'}`}>
            {result.ok ? <Check aria-hidden="true" /> : <TriangleAlert aria-hidden="true" />} {result.text}
          </p>
        )}
      </div>
    </div>
  );
}
