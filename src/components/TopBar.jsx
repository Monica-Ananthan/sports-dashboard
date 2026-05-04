import { useState } from "react";

const NAV_LINKS = ["Live Match", "Scorecard", "Commentary", "Players", "My Matches"];

export default function TopBar({ onSearch }) {
  const [active, setActive] = useState("Live Match");
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  function handleSearch(e) {
    const val = e.target.value;
    setQuery(val);
    if (onSearch) onSearch(val.toLowerCase().trim());
  }

  function handleKeyDown(e) {
    if (e.key === "Escape") { setQuery(""); if (onSearch) onSearch(""); }
  }

  return (
    <header style={{
      display: "flex", alignItems: "center", gap: 24, padding: "0 24px",
      height: 56, borderBottom: "1px solid var(--border)", background: "var(--sidebar)",
      flexShrink: 0
    }}>
      <nav style={{ display: "flex", gap: 4 }}>
        {NAV_LINKS.map(link => (
          <a key={link} onClick={() => setActive(link)} style={{
            padding: "6px 14px", cursor: "pointer",
            fontWeight: 500, fontSize: 13, textDecoration: "none",
            borderTop:"5px solid", borderColor: active === link ? "var(--accent)" : "transparent",
            color: active === link ? "var(--accent)" : "var(--muted)",
            transition: ".2s"
          }}>{link}</a>
        ))}
      </nav>

      <div style={{
        marginLeft: "auto", display: "flex", alignItems: "center", gap: 8,
        background: "#3D5267", border: `1px solid ${focused ? "rgba(232,255,71,0.3)" : "var(--text)"}`,
        borderRadius: "25px", padding: "7px 14px", width: "30%", transition: ".2s"
      }}>
        <input
          type="text"
          value={query}
          onChange={handleSearch}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search Matches, Players, Stats ..."
          style={{
            background: "#3D5267", border: "none", outline: "none", borderRadius:"25px", 
            color: "#fff", fontFamily: "inherit", fontSize: 13, width: "100%"
          }}
        />
        <img
          src="/assets/images/search.png"
          alt="search"
          width={16} height={16}
          style={{ objectFit: "contain", flexShrink: 0 }}
          onError={e => { e.target.replaceWith(Object.assign(document.createElement("span"), { textContent: "🔍", style: "font-size:14px" })); }}
        />
        {query && (
          <span
            onClick={() => { setQuery(""); if (onSearch) onSearch(""); }}
            style={{ cursor: "pointer", color: "var(--muted)", fontSize: 18, lineHeight: 1, flexShrink: 0 }}
          >×</span>
        )}
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <div style={{ width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <img src="/assets/images/notification.png" alt="Notifications" style={{ objectFit: "contain" }} />
        </div>
        <div style={{ width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <img src="/assets/images/message.png" alt="Messages" style={{ objectFit: "contain" }} />
        </div>
        <div style={{ width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <img src="/assets/images/outlineHeart.png" alt="Favourites" style={{ objectFit: "contain" }} />
        </div>
      </div>
           
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{
          width: 34, height: 34, borderRadius: "50%",
          background: "linear-gradient(135deg,#3b82f6,#8b5cf6)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 700, fontSize: 12, cursor: "pointer"
        }}>JD</div>
        <span style={{ fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Jane Doe</span>
      </div>
    </header>
  );
}