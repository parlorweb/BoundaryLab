import { MailCheck, TriangleAlert } from 'lucide-react';
import { useId, useRef, useState, type FormEvent, type HTMLInputAutoCompleteAttribute } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import { authMessage, continueWithGoogle, isEmail, MIN_PASSWORD } from '../lib/auth';
import { config, supabase } from '../lib/supabase';
import { BackupActions } from './BackupActions';
import { Dialog } from './Dialog';
import { Segmented } from './ui';

/** Closes itself on success through the caller, which stops rendering it once someone is signed in. */
export function AuthDialog({ initialError, onClose }: { initialError?: string | null; onClose: () => void }) {
  return supabase
    ? <SignIn client={supabase} initialError={initialError} onClose={onClose} />
    : <NotConfigured onClose={onClose} />;
}

function NotConfigured({ onClose }: { onClose: () => void }) {
  return (
    <Dialog title="Sign in to sync" onClose={onClose}>
      <p>Cloud sync isn’t configured on this preview yet, so there is no account to sign in to here.</p>
      <p>You can keep studying as a guest: everything is saved in this browser. To move it to another device, export a backup here and import it there.</p>
      <BackupActions />
    </Dialog>
  );
}

type Method = 'password' | 'link';
type Errors = { email?: string; password?: string; form?: string };

function SignIn({ client, initialError, onClose }: { client: SupabaseClient; initialError?: string | null; onClose: () => void }) {
  const [method, setMethod] = useState<Method>('password');
  const [creating, setCreating] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({ form: initialError ?? undefined });
  const [busy, setBusy] = useState<'form' | 'google' | null>(null);
  const [sent, setSent] = useState<string | null>(null);
  const emailInput = useRef<HTMLInputElement>(null);
  const passwordInput = useRef<HTMLInputElement>(null);

  const withPassword = method === 'password';
  const isNew = withPassword && creating;

  const validate = (): Errors => {
    const found: Errors = {};
    if (!email.trim()) found.email = 'Enter your email.';
    else if (!isEmail(email)) found.email = 'Enter a full email address, like name@example.com.';
    if (withPassword && !password) found.password = 'Enter your password.';
    else if (isNew && password.length < MIN_PASSWORD) found.password = `Use at least ${MIN_PASSWORD} characters.`;
    return found;
  };

  const send = async (): Promise<Errors> => {
    const address = email.trim();
    const redirect = window.location.origin;
    if (!withPassword) {
      const { error } = await client.auth.signInWithOtp({ email: address, options: { emailRedirectTo: redirect } });
      if (error) return { form: authMessage(error) };
      setSent(`We sent a sign-in link to ${address}. Open it on the device you want to sign in on.`);
      return {};
    }
    if (!isNew) {
      const { error } = await client.auth.signInWithPassword({ email: address, password });
      return error ? { form: authMessage(error) } : {};
    }
    const { data, error } = await client.auth.signUp({ email: address, password, options: { emailRedirectTo: redirect } });
    if (error) return { form: authMessage(error) };
    // With email confirmation on, Supabase answers a taken address with a user that has no identities.
    if (data.user?.identities?.length === 0) return { form: authMessage({ code: 'user_already_exists' }) };
    if (!data.session) setSent(`We sent a confirmation link to ${address}. Open it to finish creating your account.`);
    return {};
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (busy) return;
    const found = validate();
    setErrors(found);
    if (found.email) return emailInput.current?.focus();
    if (found.password) return passwordInput.current?.focus();
    setBusy('form');
    setErrors(await send());
    setBusy(null);
  };

  const google = async () => {
    if (busy || !config) return;
    setBusy('google');
    setErrors({});
    const problem = await continueWithGoogle(client, config);
    if (problem) {
      setErrors({ form: problem });
      setBusy(null);
    }
  };

  const change = (next: () => void) => {
    next();
    setErrors({});
  };

  if (sent) {
    return (
      <Dialog key="sent" title="Check your email" onClose={onClose}>
        <p className="message ok" role="status"><MailCheck aria-hidden="true" /> {sent}</p>
        <p className="muted">Nothing there after a few minutes? Look in your spam folder. You can keep studying in the meantime.</p>
        <div className="btn-row">
          <button type="button" className="btn primary" onClick={onClose}>Keep studying</button>
          <button type="button" className="btn ghost" onClick={() => setSent(null)}>Use another email</button>
        </div>
      </Dialog>
    );
  }

  const action = !withPassword ? 'Email me a sign-in link' : isNew ? 'Create account' : 'Sign in';
  const working = !withPassword ? 'Sending link…' : isNew ? 'Creating account…' : 'Signing in…';

  return (
    <Dialog key="form" title={isNew ? 'Create an account to sync' : 'Sign in to sync'} onClose={onClose}>
      <p className="muted">Progress in this browser merges into your account. If someone else used this computer, only work done after they signed out is added.</p>

      <button type="button" className="btn" onClick={() => void google()}>
        <GoogleMark /> {busy === 'google' ? 'Opening Google…' : 'Continue with Google'}
      </button>

      <p className="or">or use your email</p>

      <Segmented
        label="Sign-in method"
        value={method}
        options={[{ id: 'password', label: 'Email + password' }, { id: 'link', label: 'Magic link' }]}
        onChange={(id) => change(() => setMethod(id))}
      />

      <form className="auth-form" noValidate onSubmit={(event) => void submit(event)}>
        <Field label="Email" type="email" autoComplete="email" input={emailInput} value={email} error={errors.email} onChange={setEmail} />
        {withPassword && (
          <Field
            key={isNew ? 'new' : 'current'}
            label="Password"
            type="password"
            autoComplete={isNew ? 'new-password' : 'current-password'}
            hint={isNew ? `At least ${MIN_PASSWORD} characters.` : undefined}
            input={passwordInput}
            value={password}
            error={errors.password}
            onChange={setPassword}
          />
        )}
        <div role="alert">
          {errors.form && <p className="message bad"><TriangleAlert aria-hidden="true" /> {errors.form}</p>}
        </div>
        <button type="submit" className="btn primary">{busy === 'form' ? working : action}</button>
      </form>

      {withPassword && (
        <p className="auth-switch muted">
          {isNew ? 'Already have an account?' : 'New here?'}{' '}
          <button type="button" className="link-btn" onClick={() => change(() => setCreating(!creating))}>
            {isNew ? 'Sign in instead' : 'Create an account'}
          </button>
        </p>
      )}
    </Dialog>
  );
}

function Field({ label, type, autoComplete, hint, input, value, error, onChange }: {
  label: string;
  type: 'email' | 'password';
  autoComplete: HTMLInputAutoCompleteAttribute;
  hint?: string;
  input: React.RefObject<HTMLInputElement | null>;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  const note = error ?? hint;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        ref={input}
        id={id}
        type={type}
        autoComplete={autoComplete}
        autoCapitalize="none"
        spellCheck={false}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? `${id}-note` : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {note && <span id={`${id}-note`} className={error ? 'field-error' : undefined}>{note}</span>}
    </div>
  );
}

/** Google's brand rules fix these four colours, so they are the one exception to the token palette. */
function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}
