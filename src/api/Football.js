import {
  MOCK_STANDINGS_PL,
  MOCK_STANDINGS_LA,
  MOCK_RECENT_MATCHES,
  MOCK_LIVE_MATCHES,
} from "./mockData";

const API_KEY  = import.meta.env.VITE_RAPIDAPI_KEY;
const BASE_URL = "https://api-football-v1.p.rapidapi.com/v3";
const CACHE_TTL = 60 * 60 * 1000;

const headers = {
  "X-RapidAPI-Key": API_KEY,
  "X-RapidAPI-Host": "api-football-v1.p.rapidapi.com",
};

const memCache = {};
function getCached(key) {
  const e = memCache[key];
  return e && Date.now() - e.ts < CACHE_TTL ? e.data : null;
}
function setCache(key, data) { memCache[key] = { data, ts: Date.now() }; }

async function apiFetch(endpoint) {
  const cached = getCached(endpoint);
  if (cached) return cached;
  const res  = await fetch(`${BASE_URL}${endpoint}`, { headers });
  const json = await res.json();
  if (res.status === 429) throw new Error("429");
  if (!res.ok || (json.errors && Object.keys(json.errors).length)) throw new Error("api_error");
  setCache(endpoint, json);
  return json;
}

function getBestSeason() {
  const m = new Date().getMonth() + 1;
  const y = new Date().getFullYear();
  return m >= 8 ? y : y - 1;
}

export async function fetchLiveMatches() {
  try {
    const data = await apiFetch("/fixtures?live=all");
    const live = data.response || [];
    return live.length ? live : MOCK_LIVE_MATCHES;
  } catch { return MOCK_LIVE_MATCHES; }
}

export async function fetchStandingsData(leagueId = 39) {
  try {
    const season = getBestSeason();
    const data   = await apiFetch(`/standings?league=${leagueId}&season=${season}`);
    const rows   = data.response?.[0]?.league?.standings?.[0];
    return rows?.length ? rows : (leagueId === 39 ? MOCK_STANDINGS_PL : MOCK_STANDINGS_LA);
  } catch { return leagueId === 39 ? MOCK_STANDINGS_PL : MOCK_STANDINGS_LA; }
}

export async function fetchRecentAndUpcoming(leagueId = 39) {
  try {
    const season = getBestSeason();
    const data   = await apiFetch(`/fixtures?league=${leagueId}&season=${season}&last=10`);
    const rows   = (data.response || []).reverse();
    return rows.length ? rows : MOCK_RECENT_MATCHES;
  } catch { return MOCK_RECENT_MATCHES; }
}