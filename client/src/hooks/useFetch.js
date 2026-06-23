import { useState, useEffect, useCallback } from 'react';

/**
 * Generic data-fetching hook with loading / error states and proper cleanup.
 * The request runs once on mount (and whenever `deps` change). The `active`
 * flag prevents state updates after unmount (memory-leak teardown).
 *
 * @param {Function} fetcher async function returning data
 * @param {Array} deps dependency list controlling re-fetch
 */
export default function useFetch(fetcher, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const refetch = useCallback(() => setReloadKey((k) => k + 1), []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetcher()
      .then((result) => {
        if (active) setData(result);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load data');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadKey]);

  return { data, loading, error, refetch, setData };
}
