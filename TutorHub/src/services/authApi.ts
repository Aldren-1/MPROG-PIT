import type { AuthError, Session } from '@supabase/supabase-js';

import { supabase } from '@/services/supabase';

export type Credentials = {
  email: string;
  password: string;
};

export type RegistrationResult = {
  needsEmailConfirmation: boolean;
};

function toFriendlyAuthMessage(error: AuthError): string {
  const message = error.message.toLowerCase();

  if (message.includes('invalid login credentials')) return 'Wrong email or password.';
  if (message.includes('already registered')) return 'An account with this email already exists.';
  if (message.includes('email not confirmed')) return 'Confirm your email first, then log in.';
  if (message.includes('network') || message.includes('fetch')) {
    return 'No connection. Check your internet and try again.';
  }
  return 'Something went wrong. Please try again.';
}

export async function signInWithEmail({ email, password }: Credentials): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
  if (error) throw new Error(toFriendlyAuthMessage(error));
}

export async function registerWithEmail({ email, password }: Credentials): Promise<RegistrationResult> {
  const { data, error } = await supabase.auth.signUp({ email: email.trim(), password });
  if (error) throw new Error(toFriendlyAuthMessage(error));
  return { needsEmailConfirmation: data.session === null };
}

export async function signOutCurrentUser(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(toFriendlyAuthMessage(error));
}

export async function fetchCurrentSession(): Promise<Session | null> {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw new Error(toFriendlyAuthMessage(error));
  return data.session;
}

export function subscribeToSession(onSessionChange: (session: Session | null) => void): () => void {
  const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
    onSessionChange(nextSession);
  });
  return () => data.subscription.unsubscribe();
}