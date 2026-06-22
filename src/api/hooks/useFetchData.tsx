import { AxiosError } from 'axios';
import { useState, useEffect, useCallback } from 'react';

import useScrollRestoration from 'src/hooks/useScrollRestoration';

import { useAuthContext } from 'src/auth/hooks';

import { getRequest } from '../api-requests';

interface UseFetchDataResponse<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
  fetchData: () => Promise<void>;
}

export function useFetchData<T, U = undefined>(url: string, params?: U): UseFetchDataResponse<T> {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const { user } = useAuthContext();
  const fetchData = useCallback(async () => {
    if (!user?.synced_with_poster) {
      setLoading(false);
      setData(null);
      return;
    }
    try {
      setLoading(true);

      setError(null);
      const response = await getRequest<T, U>(url, params);
      setData(response);
    } catch (err) {
      if (err instanceof AxiosError) {
        setError(err.message);
      } else {
        setError(err);
      }
    } finally {
      setLoading(false);
    }
  }, [user?.synced_with_poster, url, params]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useScrollRestoration(loading);
  return { data, error, loading, fetchData };
}
