import { TableRowSkeleton } from "./Skeleton";

function TeamLogo({ logo, name }) {
  return logo
    ? <img src={logo} alt={name} style={{ width: 18, height: 18, borderRadius: "50%", objectFit: "contain" }} onError={e => { e.target.style.display = "none"; }}/>
    : <div style={{ width: 18, height: 18, borderRadius: "50%", background: "var(--card2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10 }}>⚽</div>;
}

export default function LeagueTable({ flag, name, country, standings = [], loading }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontSize: 16 }}>{flag}</span>
        <div>
          <div style={{ fontWeight: 700, fontSize: 13 }}>{name}</div>
          <div style={{ color: "var(--muted)", fontSize: 11 }}>{country}</div>
        </div>
        <span style={{ marginLeft: "auto", color: "var(--muted)", fontSize: 18, cursor: "pointer" }}>›</span>
      </div>
    <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14 }}>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 20px 20px 28px 28px 28px", gap: 4, padding: "6px 14px", color: "var(--muted)", fontSize: 10, fontWeight: 600, textTransform: "uppercase" }}>
        <span>Team</span><span>D</span><span>L</span><span>Ga</span><span>Gd</span><span>Pts</span>
      </div>

      {loading
        ? <TableRowSkeleton rows={5} />
        : standings.slice(0, 5).map((row, i) => (
          <div key={i} style={{
            display: "grid", gridTemplateColumns: "1fr 20px 20px 28px 28px 28px",
            gap: 4, alignItems: "center", padding: "7px 14px",
            borderTop: "1px solid var(--border)", cursor: "pointer"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <TeamLogo logo={row.team?.logo} name={row.team?.name} />
              <span style={{ fontWeight: 500, fontSize: 12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 90 }}>{row.team?.name}</span>
            </div>
            <span style={{ fontSize: 12, color: "var(--muted)", textAlign: "center" }}>{row.all?.draw}</span>
            <span style={{ fontSize: 12, color: "var(--muted)", textAlign: "center" }}>{row.all?.lose}</span>
            <span style={{ fontSize: 12, color: "var(--muted)", textAlign: "center" }}>{row.all?.goals?.for}</span>
            <span style={{ fontSize: 12, color: "var(--muted)", textAlign: "center" }}>{row.goalsDiff}</span>
            <span style={{ fontWeight: 700, fontSize: 12, color: "var(--accent)" }}>{row.points}</span>
          </div>
        ))
      }
    </div>
    </div>
  );
}