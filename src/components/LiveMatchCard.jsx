import { LiveCardSkeleton } from "./Skeleton";

function TeamLogo({ logo, name, size = 36 }) {
  return logo
    ? <img src={logo} alt={name} style={{ width: size, height: size, borderRadius: "50%", objectFit: "contain", background: "var(--card2)", padding: 2 }} onError={e => { e.target.style.display = "none"; }}/>
    : <div style={{ width: size, height: size, borderRadius: "50%", background: "var(--card2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.45 }}>⚽</div>;
}

export default function LiveMatchCard({ fixture, loading, showOdds = true }) {
  if (loading) return <LiveCardSkeleton />;

  if (!fixture) return (
    <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14, padding: 14, textAlign: "center", color: "var(--muted)", fontSize: 12 }}>
      No live match
    </div>
  );

  const { teams, goals, fixture: fix, league } = fixture;
  const isLive = ["1H","2H","HT","ET","P"].includes(fix.status.short);
  const elapsed = fix.status.elapsed;

  return (
    <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14, padding: 14 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <TeamLogo logo={teams?.home?.logo} name={teams?.home?.name} />
          <span style={{ fontSize: 11, fontWeight: 600, color: "var(--muted)", textAlign: "center", maxWidth: 70, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{teams?.home?.name}</span>
        </div>

        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, letterSpacing: 2, lineHeight: 1 }}>
            {goals?.home ?? 0}:{goals?.away ?? 0}
          </div>
          {isLive
            ? <div style={{ fontSize: 11, color: "var(--green)", marginTop: 2 }}>● {elapsed}'</div>
            : <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{fix.status.short}</div>
          }
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <TeamLogo logo={teams?.away?.logo} name={teams?.away?.name} />
          <span style={{ fontSize: 11, fontWeight: 600, color: "var(--muted)", textAlign: "center", maxWidth: 70, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{teams?.away?.name}</span>
        </div>
      </div>

      {showOdds && (
        <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
          {["1", "X", "2"].map((label, i) => (
            <div key={i} style={{
              flex: 1, padding: 6, background: "var(--card2)", borderRadius: 8,
              textAlign: "center", fontWeight: 700, fontSize: 13, cursor: "pointer",
              border: "1px solid var(--border)"
            }}>{label}</div>
          ))}
        </div>
      )}
    </div>
  );
}