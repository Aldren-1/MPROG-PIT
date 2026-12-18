import type { Session } from '@supabase/supabase-js';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { fetchCurrentSession, subscribeToSession } from '@/services/authApi';

type AuthContextValue = {
  session: Session | null;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    fetchCurrentSession()
      .then((restoredSession) => {
        if (isActive) setSession(restoredSession);
      })
      .catch(() => {
        if (isActive) setSession(null);
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    const unsubscribe = subscribeToSession(setSession);

    return () => {
      isActive = false;
      unsubscribe();
    };
  }, []);

  const value = useMemo(() => ({ session, isLoading }), [session, isLoading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const authContext = useContext(AuthContext);
  if (!authContext) throw new Error('useAuth must be used inside an AuthProvider.');
  return authContext;
}