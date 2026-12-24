import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchPage } from '../api/pages';
import { ApiError } from '../api/client';
import type { PageRecord } from '../data/types';

interface PageState {
  page: PageRecord | null;
  loading: boolean;
  error: string;
  notFound: boolean;
}

export function usePage(slug: string) {
  const [state, setState] = useState<PageState>({
    page: null,
    loading: true,
    error: '',
    notFound: false,
  });
  const [reloadKey, setReloadKey] = useState(0);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setState((prev) => ({ ...prev, loading: true, error: '', notFound: false }));

    fetchPage(slug, controller.signal)
      .then((page) => {
        if (controller.signal.aborted) return;
        setState({ page, loading: false, error: '', notFound: false });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        const apiError = error as ApiError;
        setState({
          page: null,
          loading: false,
          error: apiError.status === 404 ? '' : apiError.message,
          notFound: apiError.status === 404,
        });
      });

    return () => controller.abort();
  }, [slug, reloadKey]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  return { ...state, reload };
}
