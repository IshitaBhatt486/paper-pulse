import { useState, useEffect, useCallback } from "react";

export function usePapers() {
  const [papers, setPapers]         = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [fetchedAt, setFetchedAt]   = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchPapers = useCallback(async (isManual = false) => {
    if (isManual) setIsRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/papers");
      if (!res.ok) throw new Error("Unable to load papers right now. Please try again shortly.");
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setPapers(data.papers || []);
      setFetchedAt(data.fetchedAt ? new Date(data.fetchedAt) : new Date());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  // Initial load + auto-refresh every 10 minutes
  useEffect(() => {
    fetchPapers();
    const id = setInterval(() => fetchPapers(), 10 * 60 * 1000);
    return () => clearInterval(id);
  }, [fetchPapers]);

  return { papers, loading, error, fetchedAt, isRefreshing, fetchPapers };
}
