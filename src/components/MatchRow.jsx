import { useState } from "react";

function TeamLogo({ logo, name }) {
  return logo
    ? <img src={logo} alt={name} style={{ width: 28, height: 28, borderRadius: "50%", objectFit: "contain", background: "var(--card2)", padding: 2 }} onError={e => { e.target.style.display = "none"; }} />
    : <div style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--card2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>⚽</div>;
}

export default function MatchRow({ fixture }) {
  const [fav, setFav] = useState(false);
  const [hovered, setHovered] = useState(false);

  if (!fixture) return null;
  const { teams, goals, fixture: fix, league } = fixture;

  const isLive = ["1H", "2H", "HT", "ET", "P"].includes(fix.status.short);
  const isFinished = fix.status.short === "FT";

  const kickoff = new Date(fix.date);
  const timeStr = kickoff.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex", alignItems: "center", gap: 12,
        background: hovered ? "var(--card2)" : "var(--card)",
        border: `1px solid ${hovered ? "rgba(232,255,71,0.3)" : "var(--border)"}`,
        borderRadius: 12, padding: "14px 18px", marginBottom: 8,
        cursor: "pointer", transition: ".2s"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, width: 140 }}>
        <TeamLogo logo={teams?.home?.logo} name={teams?.home?.name} />
        <span style={{ fontWeight: 600, fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{teams?.home?.name}</span>
      </div>

      <div style={{width:"75px"}}><img src="../../assets/images/vIcon.png" alt="Clock" /></div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, width: 140 }}>
        <TeamLogo logo={teams?.away?.logo} name={teams?.away?.name} />
        <span style={{ fontWeight: 600, fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{teams?.away?.name}</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 5, color: "var(--muted)", fontSize: 12, width: 100 }}>
        <img src="../../assets/images/clockIcon.png" alt="Clock" />
        {isLive ? `${fix.status.elapsed}'` : timeStr}
        {isLive && <span style={{ fontSize: 9, fontWeight: 700, color: "var(--accent2)", marginLeft: 2 }}>LIVE</span>}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 5, color: "var(--muted)", fontSize: 12, flex: 1 }}>
        <img src="../../assets/images/locIcon.png" alt="Location" />
        {fix.venue?.city || league?.country || "—"}
      </div>

      <div
        onClick={e => { e.stopPropagation(); setFav(f => !f); }}
        title={fav ? "Remove from favourites" : "Add to favourites"}
        style={{ width: 30, height: 30, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, transition: ".2s", background: fav ? "rgba(255,71,71,0.12)" : "transparent" }}
      >
        <img
          src={fav ? "/assets/images/outlineHeart.png" : "/assets/images/redHeart.png"}
          alt={fav ? "Favourited" : "Add to favourites"}
          style={{ objectFit: "contain", transition: ".2s" }}
          onError={e => {
            e.target.style.display = "none";
            e.target.parentNode.style.fontSize = "18px";
          }}
        />
      </div>

      <div style={{ width: 1, height: 24, background: "var(--border)" }} />

      <div style={{ display: "flex", alignItems: "center", gap: 4, color: hovered ? "var(--accent)" : "var(--muted)", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", transition: ".2s" }}>
        View Details <img src="../assets/images/Rightarrow.png" alt="Right Arrow" />
      </div>
    </div>
  );
}