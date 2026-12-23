import { useCallback, useEffect, useRef, useState } from 'react';
import { supabase } from './supabase';
import { markSignedOut, StudySync, type SyncStatus } from './sync';

export interface AccountUser {
  id: string;
  label: string;
}

export interface Account {
  /** False only while a saved sign-in is being checked. */
  ready: boolean;
  /** Null in Guest Mode. */
  user: AccountUser | null;
  status: SyncStatus;
  syncNow: () => void;
  /**
   * Saves to the account, then signs out of this browser only. Resolves false, still signed in, when the
   * latest work could not be saved. Pass `force` to leave anyway; the work stays in this browser.
   */
  signOut: (force?: boolean) => Promise<boolean>;
}

export function useAccount(): Account {
  const [ready, setReady] = useState(supabase === null);
  const [user, setUser] = useState<AccountUser | null>(null);
  const [report, setReport] = useState<{ userId: string; status: SyncStatus } | null>(null);
  const sync = useRef<StudySync | null>(null);

  useEffect(() => {
    if (!supabase) return;
    let signedIn = false;
    // Keep this callback synchronous: awaiting another auth call inside it deadlocks supabase-js.
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' && signedIn) markSignedOut();
      signedIn = session !== null;
      const next = session && { id: session.user.id, label: session.user.email || 'Signed in' };
      setUser((current) => (current?.id === next?.id && current?.label === next?.label ? current : next));
      setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = user?.id;
  // The last account's "Synced" says nothing about the next one.
  const status = report && report.userId === userId ? report.status : 'syncing';
  useEffect(() => {
    if (!supabase || !userId) return;
    const current = new StudySync(supabase, userId, (status) => setReport({ userId, status }));
    sync.current = current;
    current.start();
    return () => {
      current.stop();
      sync.current = null;
      setReport(null);
    };
  }, [userId]);

  const syncNow = useCallback(() => void sync.current?.sync(), []);

  const signOut = useCallback(async (force = false) => {
    if (!supabase) return true;
    if (!force && sync.current && !(await sync.current.sync())) return false;
    // `local` leaves other devices signed in. It clears this browser even when the server cannot be reached.
    await supabase.auth.signOut({ scope: 'local' });
    return true;
  }, []);

  return { ready, user, status, syncNow, signOut };
}
