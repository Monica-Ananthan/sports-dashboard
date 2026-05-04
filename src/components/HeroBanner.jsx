export default function HeroBanner({ fixture }) {
  if (!fixture) return (
    <div style={{
      height: 260, background: "#273747",
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "var(--muted)", fontSize: 14, flexShrink: 0
    }}>No featured match today</div>
  );

  const { teams, goals, fixture: fix, league } = fixture;
  const isLive = ["1H","2H","HT","ET","P"].includes(fix.status.short);
  const kickoff = new Date(fix.date);
  const timeStr = kickoff.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div style={{
      height: 260,
      background: "#273747",
      position: "relative", overflow: "hidden", flexShrink: 0,
      display: "flex", alignItems: "flex-end", padding: "28px 32px"
    }}>
      <div style={{
        position: "absolute", top: -10, right: 0,
        fontFamily: "'Bebas Neue',sans-serif", fontSize: 180,
        color: "rgba(255,255,255,0.025)", lineHeight: 1, pointerEvents: "none",
        userSelect: "none"
      }}>{teams?.home?.name?.slice(0,3).toUpperCase()}</div>

      <div style={{
        position: "absolute", left: "52%", transform: "translateX(-50%)", bottom: 0,
        height: "90%", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 16, zIndex: 1
      }}>
        {teams?.home?.logo && <img src={teams.home.logo} alt={teams.home.name} style={{ height: "60%", objectFit: "contain", filter: "drop-shadow(0 0 30px rgba(59,130,246,0.3))", opacity: 0.9 }}/>}
        <span style={{ fontSize: 28, fontFamily: "'Bebas Neue',sans-serif", color: "var(--muted)", alignSelf: "center" }}>VS</span>
        {teams?.away?.logo && <img src={teams.away.logo} alt={teams.away.name} style={{ height: "60%", objectFit: "contain", filter: "drop-shadow(0 0 30px rgba(255,71,71,0.3))", opacity: 0.9 }}/>}
      </div>

      <div style={{ position: "relative", zIndex: 2 }}>
        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 42, lineHeight: 1, letterSpacing: 1 }}>
          {teams?.home?.name}
          <span style={{ color: "var(--muted)", fontSize: 30, display: "block", marginTop: 4 }}>{teams?.away?.name}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 10, color: "var(--muted)", fontSize: 13 }}>
          <span style={{display:"flex"}}><img src="../assets/images/clockIcon.png" alt="Clock" style={{ marginRight: 8 }} /> {timeStr}</span>
          <span style={{display:"flex"}}><img src="../assets/images/locIcon.png" alt="Location" style={{ marginRight: 8 }} /> {fix.venue?.city || league?.country || "TBD"}</span>
        </div>
      </div>

      <div style={{
        position: "absolute", right: 28, top: "50%", transform: "translateY(-50%)", zIndex: 3,
        background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)",
        border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, padding: "20px 24px", textAlign: "center"
      }}>
        <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: 1, textTransform: "uppercase" }}>Offer</div>
        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 36, lineHeight: 1 }}>Up To $50</div>
        <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>Free Matched</div>
        <button style={{
          marginTop: 14, background: "var(--text)", color: "var(--bg)", border: "none",
          borderRadius: 25, padding: "12px 20px", display:"flex", lineHeight:1, fontWeight: 700, cursor: "pointer",
          fontSize: 13, width: "100%"
        }}>Join Now <img style={{paddingLeft:"8px"}} src="../assets/images/brArrow.png" /> </button>
      </div>
    </div>
  );
}