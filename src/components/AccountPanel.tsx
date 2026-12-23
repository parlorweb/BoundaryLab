import { Check, CloudOff, HardDrive, RefreshCw, TriangleAlert } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Account } from '../lib/account';
import type { SyncStatus } from '../lib/sync';
import { FOCUS_HOME } from './Dialog';

const STATUS: Record<SyncStatus, { label: string; icon: ReactNode; detail: string }> = {
  synced: { label: 'Synced', icon: <Check />, detail: 'Your progress is saved to your account.' },
  syncing: { label: 'Syncing…', icon: <RefreshCw />, detail: 'Saving your latest changes to your account.' },
  offline: { label: 'Offline', icon: <CloudOff />, detail: 'Your work is saved in this browser and will sync when you are back online.' },
  error: { label: 'Not synced', icon: <TriangleAlert />, detail: 'Your work is saved in this browser. Your account could not be updated; we will keep trying.' },
};

/** The account state and its actions. `detailed` adds a plain-words explanation, for Settings. */
export function AccountPanel({ account, onSignIn, detailed = false }: {
  account: Account;
  onSignIn: () => void;
  detailed?: boolean;
}) {
  const { ready, user, status } = account;
  const panel = useRef<HTMLDivElement>(null);
  const leaving = useRef(false);
  const [unsaved, setUnsaved] = useState(false);

  useEffect(() => {
    if (status === 'synced' || !user) setUnsaved(false);
  }, [status, user]);

  const signOut = async () => {
    if (leaving.current) return;
    leaving.current = true;
    const left = await account.signOut(unsaved);
    leaving.current = false;
    setUnsaved(!left);
    if (left) panel.current?.focus();
  };

  return (
    <div className="account" ref={panel} role="group" aria-label="Account" tabIndex={-1} {...{ [FOCUS_HOME]: '' }}>
      {user ? (
        <>
          <p className="account-who" title={user.label}>{user.label}</p>
          <p className={`account-status ${status}`}><span aria-hidden="true">{STATUS[status].icon}</span>{STATUS[status].label}</p>
          {detailed && <p className="muted">{STATUS[status].detail}</p>}
          <div className="btn-row">
            <button type="button" className="btn" onClick={account.syncNow}>Sync now</button>
            <button type="button" className="btn ghost" onClick={() => void signOut()}>{unsaved ? 'Sign out anyway' : 'Sign out'}</button>
          </div>
          {unsaved && (
            <p className="message bad" role="alert">
              Your latest changes have not reached your account. If you sign out now, they stay only in this browser.
            </p>
          )}
        </>
      ) : (
        <>
          <p className="account-who"><HardDrive aria-hidden="true" /> {ready ? 'Guest · local only' : 'Checking sign-in…'}</p>
          {detailed && <p className="muted">Your progress is saved in this browser. Sign in to carry it to your other devices.</p>}
          {ready && <button type="button" className="btn" onClick={onSignIn}>Sign in to sync</button>}
        </>
      )}
    </div>
  );
}
