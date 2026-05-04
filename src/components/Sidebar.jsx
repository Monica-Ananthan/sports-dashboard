import { useState } from "react";

const NAV_ITEMS = [
  { id: "dashboard", title: "Dashboard", icon: <img src="/assets/images/DashIcon.png" alt="Dashboard" /> },
  { id: "players", title: "Players", icon: <img src="/assets/images/playerIcon.png" alt="Players" /> },
  { id: "stats", title: "Stats", icon: <img src="/assets/images/barIcon.png" alt="Stats" /> },
  { id: "football", title: "Football", icon: <img src="/assets/images/footballIcon.png" alt="Football" /> },
  { id: "soccer", title: "Soccer", icon: <img src="/assets/images/soccerIcon.png" alt="Soccer" /> },
  { id: "shuttle", title: "Shuttle", icon: <img src="/assets/images/shuttleIcon.png" alt="Shuttle" /> },
  { id: "batminton", title: "Batminton", icon: <img src="/assets/images/batIcon.png" alt="Batminton" /> },
  { id: "volleyball", title: "Volleyball", icon: <img src="/assets/images/vollIcon.png" alt="Volleyball" /> },
  { id: "tennis", title: "Tennis", icon: <img src="/assets/images/cricIcon.png" alt="Tennis" /> },
  { id: "basketball", title: "Basketball", icon: <img src="/assets/images/baskIcon.png" alt="Basketball" /> },
];

export default function Sidebar() {
  const [active, setActive] = useState("football");
  return (
    <aside style={{
      width: 60, background: "var(--sidebar)", display: "flex", flexDirection: "column",
      alignItems: "center", padding: "16px 0", gap: 6, borderRight: "1px solid var(--border)", zIndex: 10, flexShrink: 0
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, cursor: "pointer"
      }}>
        <img src="/assets/images/menu.png" alt="menu" style={{ width: 18, height: 18 }}/>
      </div>

      {NAV_ITEMS.map(item => (
        <div key={item.id}
          title={item.title}
          onClick={() => setActive(item.id)}
          style={{
            width: 40, height: 40, display: "flex", alignItems: "center",
            justifyContent: "center", cursor: "pointer",
            borderLeft:"5px solid", borderColor: active === item.id ? "var(--accent)" : "transparent",
            color: active === item.id ? "var(--accent)" : "var(--muted)",
            transition: ".2s"
          }}
        >
          <div style={{
            width: 18,
            height: 18,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            filter: active === item.id
              ? "none"
              : " opacity(1)"
          }}>
            {item.icon}
          </div>
        </div>
      ))}

      <div style={{
        marginTop: "auto", width: 36, height: 36, borderRadius: "25px",
        background: "var(--text)", border: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer", color: "var(--card2)", fontSize: 20, transition: ".2s"
      }}>+</div>
    </aside>
  );
}
