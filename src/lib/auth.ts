import type { SupabaseClient } from '@supabase/supabase-js';
import type { SupabaseConfig } from './supabase';

export const MIN_PASSWORD = 8;

export const isEmail = (value: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

interface AuthFailure {
  code?: string;
  status?: number;
  message?: string;
}

const MESSAGES: Record<string, string> = {
  invalid_credentials: 'That email and password do not match an account. Check both, or use a magic link.',
  email_not_confirmed: 'Confirm your email first. Open the link we sent when you created the account.',
  user_already_exists: 'An account already uses that email. Sign in instead.',
  email_exists: 'An account already uses that email. Sign in instead.',
  weak_password: 'That password is too easy to guess. Use a longer one.',
  email_address_invalid: 'That email address was not accepted. Check it, or use another one.',
  email_address_not_authorized: 'We cannot send email to that address yet. Try another sign-in method.',
  over_email_send_rate_limit: 'Too many emails were sent just now. Wait a few minutes, then try again.',
  over_request_rate_limit: 'Too many tries just now. Wait a minute, then try again.',
  signup_disabled: 'New accounts are closed right now. You can keep studying as a guest.',
  otp_expired: 'That sign-in link has expired or was already used. Request a new one.',
  otp_disabled: 'Magic links are not turned on yet. Use an email and password.',
  email_provider_disabled: 'Email sign-in is not turned on yet. You can keep studying as a guest.',
  provider_disabled: 'Google sign-in is not turned on yet. Use your email instead.',
  access_denied: 'Sign-in was cancelled.',
};

const UNREACHABLE = 'Could not reach the sign-in service. Check your connection and try again.';

export function authMessage(error: AuthFailure): string {
  if (error.code && MESSAGES[error.code]) return MESSAGES[error.code];
  if (!error.status || error.status >= 500) return UNREACHABLE;
  return 'Sign-in did not go through. Try again in a moment.';
}

/**
 * Sends the browser to Google. Resolves with a message when it stays put.
 *
 * `signInWithOAuth` never reports a provider that is turned off: it navigates to a page of raw JSON.
 * So ask first, and leave only when Google is there to answer.
 */
export async function continueWithGoogle(client: SupabaseClient, { url, key }: SupabaseConfig): Promise<string | null> {
  try {
    const response = await fetch(`${url}/auth/v1/settings`, { headers: { apikey: key } });
    const settings = response.ok ? await response.json() : null;
    if (settings?.external?.google === false) return MESSAGES.provider_disabled;
  } catch {
    return UNREACHABLE;
  }
  const { error } = await client.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.origin },
  });
  return error ? authMessage(error) : null;
}

/** Reads and clears the error an expired link or a cancelled Google sign-in leaves in the address bar. */
export function takeRedirectError(): string | null {
  const url = new URL(window.location.href);
  const hash = new URLSearchParams(url.hash.slice(1));
  const params = hash.has('error') || hash.has('error_code') ? hash : url.searchParams;
  const error = params.get('error');
  const code = params.get('error_code');
  if (!error && !code) return null;
  if (params === hash) url.hash = '';
  else for (const name of ['error', 'error_code', 'error_description']) url.searchParams.delete(name);
  window.history.replaceState(window.history.state, '', url.toString().replace(/#$/, ''));
  return MESSAGES[code ?? ''] ?? MESSAGES[error ?? ''] ?? authMessage({ status: 400 });
}
