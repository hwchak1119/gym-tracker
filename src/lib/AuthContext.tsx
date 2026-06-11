import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from './supabase';

type AuthState = {
  session: Session | null;
  user: User | null;
  /** Real UUID when authenticated; 'user-local' when offline/no auth */
  userId: string;
  username: string;
  loading: boolean;
  signUp: (username: string, password: string, email?: string) => Promise<string | null>;
  signIn: (username: string, password: string) => Promise<string | null>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = () => supabase as any;

/**
 * When no email is provided, derive one from the username.
 * Uses a standard domain format that passes Supabase validation.
 */
function buildEmail(username: string, providedEmail?: string): string {
  if (providedEmail?.trim()) return providedEmail.trim().toLowerCase();
  const safe = username.toLowerCase().replace(/[^a-z0-9]/g, '');
  return `${safe}@gymtracker.app`;
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null);
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
      if (data.session) void fetchUsername(data.session.user.id);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      if (s) void fetchUsername(s.user.id);
      else setUsername('');
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  async function fetchUsername(userId: string) {
    if (!supabase) return;
    const { data } = await db()
      .from('user_profiles')
      .select('username')
      .eq('id', userId)
      .maybeSingle();
    if (data?.username) setUsername(data.username as string);
  }

  async function signUp(
    uname: string,
    password: string,
    email?: string,
  ): Promise<string | null> {
    if (!supabase) return 'Supabase not configured — check your .env file';

    const trimmed = uname.trim();
    if (!trimmed) return 'Username is required';

    if (!/^[a-zA-Z0-9_]{3,20}$/.test(trimmed)) {
      return 'Username must be 3–20 characters (letters, numbers, underscores only)';
    }

    // Check username availability first
    const { data: existing } = await db()
      .from('user_profiles')
      .select('id')
      .eq('username', trimmed)
      .maybeSingle();
    if (existing) return 'Username already taken, choose another';

    const authEmail = buildEmail(trimmed, email);

    // Sign up with Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email: authEmail,
      password,
      options: {
        // Pass username in metadata as backup
        data: { username: trimmed },
      },
    });

    if (error) return error.message;
    if (!data.user) return 'Sign up failed — please try again';

    // Insert profile row.
    // If email confirmation is ON, session is null here and auth.uid() is
    // not set yet — so we must sign in first to get a valid session,
    // then insert. The simplest approach: sign in immediately after sign up.
    let userId = data.user.id;

    // Try to get a session (works when email confirm is OFF)
    if (!data.session) {
      const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
        email: authEmail,
        password,
      });
      if (signInError || !signInData.session) {
        // Email confirmation is required — tell user to check email
        return 'Account created! Please check your email to confirm, then sign in.';
      }
      userId = signInData.session.user.id;
    }

    const { error: profileError } = await db()
      .from('user_profiles')
      .insert({ id: userId, username: trimmed });

    if (profileError) {
      // Profile insert failed but auth user exists — log and continue
      console.warn('[Auth] Profile insert failed:', profileError.message);
    }

    setUsername(trimmed);
    return null;
  }

  async function signIn(uname: string, password: string): Promise<string | null> {
    if (!supabase) return 'Supabase not configured — check your .env file';

    const trimmed = uname.trim();

    // If it looks like an email, sign in directly
    if (trimmed.includes('@')) {
      const { error } = await supabase.auth.signInWithPassword({
        email: trimmed,
        password,
      });
      if (error) return 'Incorrect username or password';
      return null;
    }

    // Username login: derive the email we used at registration
    const derivedEmail = buildEmail(trimmed);

    // First try the derived email (user registered without providing email)
    const { error: derivedError } = await supabase.auth.signInWithPassword({
      email: derivedEmail,
      password,
    });

    if (!derivedError) return null;

    // If that failed, the user may have provided a real email.
    // We can't look it up without auth, so give a clear message.
    if (derivedError.message.toLowerCase().includes('invalid')) {
      return 'Incorrect username or password';
    }

    return derivedError.message;
  }

  async function signOut() {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setUsername('');
  }

  const user = session?.user ?? null;
  const userId = user?.id ?? 'user-local';

  return (
    <AuthContext.Provider value={{ session, user, userId, username, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
