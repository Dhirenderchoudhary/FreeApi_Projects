import { useState, useEffect, useCallback } from 'react';

const BASE_URL = 'https://api.freeapi.app/api/v1';

export const usePaginatedFetch = (endpoint, limit = 12) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchData = useCallback(async (pageNum) => {
    try {
      if (pageNum === 1) setLoading(true);
      else setLoadingMore(true);
      setError(null);

      const res = await fetch(`${BASE_URL}${endpoint}?page=${pageNum}&limit=${limit}`);
      const json = await res.json();

      if (!res.ok) throw new Error(json.message || 'Failed to fetch data');

      const items = json.data.data;
      
      if (pageNum === 1) {
        setData(items);
      } else {
        setData(prev => {
          // simple deduplication based on ID if possible
          const prevIds = new Set(prev.map(item => item.id || (item.items && item.items.id)));
          const newItems = items.filter(item => {
             const id = item.id || (item.items && item.items.id);
             if (id && prevIds.has(id)) return false;
             return true;
          });
          return [...prev, ...newItems];
        });
      }

      setHasMore(json.data.nextPage);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [endpoint, limit]);

  useEffect(() => {
    fetchData(page);
  }, [page, fetchData]);

  const loadMore = () => {
    if (!loadingMore && hasMore) {
      setPage(p => p + 1);
    }
  };

  const refresh = () => {
    setPage(1);
    fetchData(1);
  };

  return { data, loading, loadingMore, error, hasMore, loadMore, refresh };
};

export const useRandomFetch = (endpoint) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`${BASE_URL}${endpoint}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || 'Failed to fetch data');
      setData(json.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
};
