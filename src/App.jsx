import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import LeftPanel from "./components/LeftPanel";
import HeroBanner from "./components/HeroBanner";
import MatchRow from "./components/MatchRow";
import { MatchRowSkeleton } from "./components/Skeleton";
import { useLiveMatches, useRecentMatches } from "./hooks/useSports";
import { useState } from "react";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600;700&display=swap');
  :root {
    --bg: #0d0f14; --sidebar: #3D5267; --card: #223242; --card2: #1e2230;
    --accent: #F14A51; --accent2: #ff4747; --text: #FDFEFD; --muted: #FDFEFD;
    --border: rgba(255,255,255,0.06); --green: #22c55e; --blue: #3b82f6;
  }
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family:'DM Sans',sans-serif; background:var(--bg); color:var(--text); }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.3} }
  ::-webkit-scrollbar { width:4px; }
  ::-webkit-scrollbar-thumb { background:var(--card2); border-radius:4px; }
`;

const LEAGUE_OPTIONS = [
  { id: 39,  name: "Premier League", flag: "🇪🇸m" },
  { id: 140, name: "La Liga",        flag: "🇪🇸" },
  { id: 135, name: "Serie A",        flag: "🇮🇹" },
  { id: 78,  name: "Bundesliga",     flag: "🇩🇪" },
  { id: 61,  name: "Ligue 1",        flag: "🇫🇷" },
];

const LOCATION_OPTIONS = ["Anywhere", "England", "Spain", "Italy", "Germany", "France"];

const FilterDropdown = ({ label, options, selected, onSelect }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <div onClick={() => setOpen(o => !o)} style={{
        display: "flex", alignItems: "center", gap: 6,
        background: "var(--card2)", border: "1px solid var(--border)",
        borderRadius: 20, padding: "6px 14px", fontSize: 12,
        fontWeight: 600, cursor: "pointer", color: "var(--text)", userSelect: "none"
      }}>
        {selected} <span style={{ fontSize: 10, color: "var(--muted)" }}>▾</span>
      </div>
      {open && (
        <div style={{
          position: "absolute", top: "110%", left: 0, minWidth: 150,
          background: "var(--card2)", border: "1px solid var(--border)",
          borderRadius: 10, zIndex: 100, overflow: "hidden"
        }}>
          {options.map(opt => (
            <div key={typeof opt === "object" ? opt.id : opt}
              onClick={() => { onSelect(opt); setOpen(false); }}
              style={{
                padding: "9px 14px", cursor: "pointer", fontSize: 13,
                display: "flex", alignItems: "center", gap: 8,
                background: (typeof opt === "object" ? opt.name : opt) === selected ? "var(--card)" : "transparent",
                transition: ".15s"
              }}
            >
              {typeof opt === "object" ? `${opt.flag} ${opt.name}` : opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [selectedLeague,   setSelectedLeague]   = useState(LEAGUE_OPTIONS[0]);
  const [selectedLocation, setSelectedLocation] = useState("Anywhere");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: liveMatches,   loading: liveLoading   } = useLiveMatches();
  const { data: recentMatches, loading: recentLoading } = useRecentMatches(selectedLeague.id);

  const heroFixture = liveMatches?.[0] || recentMatches?.[0] || null;

  let allMatches = [
    ...(liveMatches || []),
    ...(recentMatches || []).filter(m =>
      !liveMatches?.find(l => l.fixture.id === m.fixture.id)
    ),
  ].slice(0, 10);

  if (selectedLocation !== "Anywhere") {
    allMatches = allMatches.filter(m =>
      m.fixture?.venue?.city?.toLowerCase().includes(selectedLocation.toLowerCase()) ||
      m.league?.country?.toLowerCase().includes(selectedLocation.toLowerCase())
    );
  }

  if (searchQuery) {
    allMatches = allMatches.filter(m =>
      m.teams?.home?.name?.toLowerCase().includes(searchQuery) ||
      m.teams?.away?.name?.toLowerCase().includes(searchQuery) ||
      m.league?.name?.toLowerCase().includes(searchQuery) ||
      m.fixture?.venue?.city?.toLowerCase().includes(searchQuery)
    );
  }

  return (
    <>
      <style>{CSS}</style>
      <div style={{ display:"flex", height:"100vh", overflow:"hidden", fontSize:13 }}>
        <Sidebar />
        <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
          <TopBar onSearch={setSearchQuery} />
          <div style={{ display:"flex", flex:1, overflow:"hidden" }}>
            <LeftPanel />
            <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
              <HeroBanner fixture={heroFixture} />

              <div style={{ flex:1, overflowY:"auto", padding:"20px 24px" }}>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:22, letterSpacing:.5 }}>Latest Matches</span>
                  </div>

                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <span style={{ fontSize:12, color:"var(--muted)", fontWeight:500 }}>Filter :</span>
                    <FilterDropdown
                      label="Sport"
                      options={LEAGUE_OPTIONS}
                      selected={selectedLeague.name}
                      onSelect={l => setSelectedLeague(l)}
                    />
                    <FilterDropdown
                      label="Location"
                      options={LOCATION_OPTIONS}
                      selected={selectedLocation}
                      onSelect={l => setSelectedLocation(l)}
                    />
                    <span style={{ fontSize:12, color:"var(--accent)", fontWeight:700, cursor:"pointer", marginLeft:4 }}>View All</span>
                  </div>
                </div>

                {recentLoading
                  ? Array.from({length:5}).map((_,i) => <MatchRowSkeleton key={i}/>)
                  : allMatches.length > 0
                    ? allMatches.map((m, i) => <MatchRow key={m.fixture?.id || i} fixture={m}/>)
                    : <div style={{ textAlign:"center", color:"var(--muted)", padding:"40px 0", fontSize:13 }}>
                        No matches found
                      </div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}