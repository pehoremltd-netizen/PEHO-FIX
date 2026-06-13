'use client';

import { useState, useCallback } from 'react';
import { api as apiClient } from '@/lib/api';

interface ApiState<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

export function useApi<T = unknown>() {
  const [state, setState] = useState<ApiState<T>>({ data: null, error: null, loading: false });

  const execute = useCallback(async (url: string, options?: RequestInit) => {
    setState({ data: null, error: null, loading: true });
    try {
      const data = await apiClient<T>(url, options);
      setState({ data, error: null, loading: false });
      return data;
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Unknown error';
      setState({ data: null, error: message, loading: false });
      return null;
    }
  }, []);

  const reset = useCallback(() => {
    setState({ data: null, error: null, loading: false });
  }, []);

  return { ...state, execute, reset };
}
