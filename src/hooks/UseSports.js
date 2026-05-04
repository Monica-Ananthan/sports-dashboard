import { useState, useEffect } from "react";
import { fetchLiveMatches, fetchStandingsData, fetchRecentAndUpcoming } from "../api/football";

function useFetch(fetchFn, refreshInterval = null) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setError(null);
        const result = await fetchFn();
        if (!cancelled) { setData(result); setLoading(false); }
      } catch (e) {
        if (!cancelled) { setError(e.message); setLoading(false); }
      }
    }
    load();
    if (refreshInterval) {
      const id = setInterval(load, refreshInterval);
      return () => { cancelled = true; clearInterval(id); };
    }
    return () => { cancelled = true; };
  }, []);

  return { data, loading, error };
}

export function useLiveMatches() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const result = await fetchLiveMatches();
        if (!cancelled) { setData(result); setLoading(false); }
      } catch (e) {
        if (!cancelled) { setError(e.message); setLoading(false); }
      }
    }
    load();
    const id = setInterval(load, 60000);
    return () => { cancelled = true; clearInterval(id); };
  }, []);

  return { data, loading, error };
}

export function useStandings(leagueId) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetchStandingsData(leagueId)
      .then(r  => { if (!cancelled) { setData(r);  setLoading(false); }})
      .catch(e => { if (!cancelled) { setError(e.message); setLoading(false); }});
    return () => { cancelled = true; };
  }, [leagueId]);

  return { data, loading, error };
}

export function useRecentMatches(leagueId) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchRecentAndUpcoming(leagueId)
      .then(r  => { if (!cancelled) { setData(r);  setLoading(false); }})
      .catch(e => { if (!cancelled) { setError(e.message); setLoading(false); }});
    return () => { cancelled = true; };
  }, [leagueId]);

  return { data, loading, error };
}