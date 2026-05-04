import LiveMatchCard from "./LiveMatchCard";
import LeagueTable from "./LeagueTable";
import { useLiveMatches, useStandings } from "../hooks/useSports";

const SectionHeader = ({ title }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
    <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: .5 }}>{title}</span>
    <div style={{ display: "flex", gap: 4 }}>
      {["‹","›"].map((c,i) => (
        <div key={i} style={{ width: 26, height: 26, borderRadius: 7, background: "var(--card2)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--muted)", fontSize: 14 }}>{c}</div>
      ))}
    </div>
  </div>
);

export default function LeftPanel() {
  const { data: liveMatches, loading: liveLoading, error: liveError } = useLiveMatches();
  const { data: plStandings,  loading: plLoading  } = useStandings(39);
  const { data: laStandings,  loading: laLoading  } = useStandings(140);

  const featuredLive  = liveMatches?.[0] || null;
  const trendingLive  = liveMatches?.[1] || liveMatches?.[0] || null;

  return (
    <div style={{
      width: 280, background: "#1E2B3B", borderRight: "1px solid var(--border)",
      overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 16, flexShrink: 0
    }}>
      <div>
        <SectionHeader title="Live Matches" />
        {liveError && liveError.includes("429")
          ? <div style={{ fontSize: 11, color: "var(--accent2)", background: "rgba(255,71,71,0.1)", borderRadius: 10, padding: 10 }}>⚠️ API limit reached. Resets in 24h.</div>
          : <LiveMatchCard fixture={featuredLive} loading={liveLoading} />
        }
      </div>

      <LeagueTable flag={<img src="/assets/images/pre.png" alt="England" />} name="Premier League" country="England" standings={plStandings || []} loading={plLoading} />
      <LeagueTable flag={<img src="/assets/images/la.png" alt="Spain" />} name="La Liga" country="Spain" standings={laStandings || []} loading={laLoading} />

      <div>
        <SectionHeader title="Trending Now" />
        <LiveMatchCard fixture={trendingLive} loading={liveLoading} showOdds={false} />
      </div>
    </div>
  );
}