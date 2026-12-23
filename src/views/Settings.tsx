import { PageHeader, Segmented } from '../components/ui';
import { CALCULATORS } from '../lib/keystrokes';
import type { Theme } from '../lib/theme';
import type { AppSettings, CalculatorId } from '../types';

export function Settings({ settings, onChange, themeChoice, onTheme }: {
  settings: AppSettings;
  onChange: (s: AppSettings) => void;
  themeChoice: Theme | null;
  onTheme: (choice: Theme | null) => void;
}) {
  return (
    <div className="stack narrow">
      <PageHeader title="Settings">Progress stays in this browser. No account is required.</PageHeader>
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
    </div>
  );
}
