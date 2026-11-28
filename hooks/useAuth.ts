'use client';

import { useCallback, useEffect, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { getSupabase } from '@/lib/supabase/client';
import { isDemoMode } from '@/lib/mock-data';

const DEMO_ADMIN_SESSION_KEY = 'dusitsawan_demo_admin_auth';
export const DEMO_ADMIN_EMAIL = 'admin@gmail.com';
export const DEMO_ADMIN_PASSWORD = 'admin';

function createMockAdminSession(): { session: Session; user: User } {
  const now = new Date().toISOString();
  const user = {
    id: 'demo-admin-001',
    aud: 'authenticated',
    role: 'authenticated',
    email: DEMO_ADMIN_EMAIL,
    email_confirmed_at: now,
    app_metadata: { provider: 'demo' },
    user_metadata: { name: 'Portfolio Demo Admin' },
    created_at: now,
  } as User;

  const session = {
    access_token: 'demo-access-token',
    refresh_token: 'demo-refresh-token',
    expires_in: 3600,
    token_type: 'bearer',
    user,
  } as Session;

  return { session, user };
}

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isDemoMode()) {
      try {
        if (sessionStorage.getItem(DEMO_ADMIN_SESSION_KEY) === 'true') {
          const mock = createMockAdminSession();
          setSession(mock.session);
          setUser(mock.user);
        }
      } catch {
        // Ignore storage errors
      }
      setLoading(false);
      return;
    }

    let supabase;
    try {
      supabase = getSupabase();
    } catch {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      setUser(s?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      setUser(s?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    if (isDemoMode()) {
      if (email.trim().toLowerCase() === DEMO_ADMIN_EMAIL && password === DEMO_ADMIN_PASSWORD) {
        const mock = createMockAdminSession();
        try {
          sessionStorage.setItem(DEMO_ADMIN_SESSION_KEY, 'true');
        } catch {
          // Ignore storage errors
        }
        setSession(mock.session);
        setUser(mock.user);
        return;
      }
      throw new Error('อีเมลหรือรหัสผ่านไม่ถูกต้อง (โหมดสาธิต: admin@gmail.com / admin)');
    }

    const supabase = getSupabase();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }, []);

  const signOut = useCallback(async () => {
    if (isDemoMode()) {
      try {
        sessionStorage.removeItem(DEMO_ADMIN_SESSION_KEY);
      } catch {
        // Ignore storage errors
      }
      setSession(null);
      setUser(null);
      return;
    }

    const supabase = getSupabase();
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }, []);

  return { session, user, loading, signIn, signOut, isAuthenticated: !!session };
}
