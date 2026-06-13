'use client';

import { useState, useEffect } from 'react';
import { api, setStoredToken } from '@/lib/api';

interface AuthState {
  user: { id: string; email: string; role: 'CLIENT' | 'ADMIN' | 'TECHNICIAN' } | null;
  loading: boolean;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({ user: null, loading: true });

  useEffect(() => {
    api<{ user: AuthState['user'] }>('/api/auth/me')
      .then((data) => setState({ user: data?.user ?? null, loading: false }))
      .catch(() => setState({ user: null, loading: false }));
  }, []);

  const logout = async () => {
    await api('/api/auth/logout', { method: 'POST' }).catch(() => {});
    setStoredToken(null);
    setState({ user: null, loading: false });
  };

  return { ...state, logout };
}
