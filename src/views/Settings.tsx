import { AccountPanel } from '../components/AccountPanel';
import { BackupActions } from '../components/BackupActions';
import { FlaggedQuestions } from '../components/FlaggedQuestions';
import { PageHeader, SectionHead, Segmented } from '../components/ui';
import type { Account } from '../lib/account';
import { CALCULATORS } from '../lib/keystrokes';
import type { Theme } from '../lib/theme';
import type { AppSettings, CalculatorId } from '../types';

export function Settings({ settings, onChange, themeChoice, onTheme, account, onSignIn }: {
  settings: AppSettings;
  onChange: (s: AppSettings) => void;
  themeChoice: Theme | null;
  onTheme: (choice: Theme | null) => void;
  account: Account;
  onSignIn: () => void;
}) {
  return (
    <div className="stack narrow">
      <PageHeader title="Settings">Progress is saved in this browser. An account is optional, and carries it to your other devices.</PageHeader>
      <ul className="rows settings">
        <li>
          <label className="field">
            Display name
            <input value={settings.displayName} autoComplete="name" onChange={(e) => onChange({ ...settings, displayName: e.target.value })} />
          </label>
        </li>
        <li>
          <label className="field">
            Calculator used for keystrokes
            <select value={settings.calculator} onChange={(e) => onChange({ ...settings, calculator: e.target.value as CalculatorId })}>
              {CALCULATORS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </label>
        </li>
        <li>
          <div className="field">
            <span>Theme</span>
            <Segmented
              label="Theme"
              value={themeChoice ?? 'device'}
              options={[{ id: 'light', label: 'Light' }, { id: 'dark', label: 'Dark' }, { id: 'device', label: 'Match device' }]}
              onChange={(id) => onTheme(id === 'device' ? null : (id as Theme))}
            />
          </div>
        </li>
      </ul>

      <section>
        <SectionHead title="Account" />
        <div className="ruled"><AccountPanel account={account} onSignIn={onSignIn} detailed /></div>
      </section>

      <FlaggedQuestions />

      <section>
        <SectionHead title="Backup" note="Importing adds to what is here. Newer answers are never replaced by older ones." />
        <div className="ruled"><BackupActions /></div>
      </section>
    </div>
  );
}
