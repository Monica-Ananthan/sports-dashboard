export const MOCK_STANDINGS_PL = [
  { team: { id: 40, name: "Liverpool",      logo: "https://media.api-sports.io/football/teams/40.png"  }, all: { played:38, win:28, draw:6, lose:4, goals:{ for:86, against:41 }}, goalsDiff:45, points:90 },
  { team: { id: 42, name: "Arsenal",        logo: "https://media.api-sports.io/football/teams/42.png"  }, all: { played:38, win:26, draw:5, lose:7, goals:{ for:79, against:44 }}, goalsDiff:35, points:83 },
  { team: { id: 50, name: "Man City",       logo: "https://media.api-sports.io/football/teams/50.png"  }, all: { played:38, win:23, draw:7, lose:8, goals:{ for:80, against:52 }}, goalsDiff:28, points:76 },
  { team: { id: 66, name: "Aston Villa",    logo: "https://media.api-sports.io/football/teams/66.png"  }, all: { played:38, win:20, draw:8, lose:10,goals:{ for:76, against:61 }}, goalsDiff:15, points:68 },
  { team: { id: 33, name: "Man United",     logo: "https://media.api-sports.io/football/teams/33.png"  }, all: { played:38, win:18, draw:6, lose:14,goals:{ for:57, against:58 }}, goalsDiff:-1, points:60 },
];

export const MOCK_STANDINGS_LA = [
  { team: { id: 541, name: "Real Madrid",   logo: "https://media.api-sports.io/football/teams/541.png" }, all: { played:38, win:26, draw:5, lose:7, goals:{ for:87, against:52 }}, goalsDiff:35, points:83 },
  { team: { id: 529, name: "Barcelona",     logo: "https://media.api-sports.io/football/teams/529.png" }, all: { played:38, win:25, draw:6, lose:7, goals:{ for:79, against:42 }}, goalsDiff:37, points:81 },
  { team: { id: 530, name: "Atletico",      logo: "https://media.api-sports.io/football/teams/530.png" }, all: { played:38, win:22, draw:8, lose:8, goals:{ for:70, against:43 }}, goalsDiff:27, points:74 },
  { team: { id: 543, name: "Athletic Club", logo: "https://media.api-sports.io/football/teams/543.png" }, all: { played:38, win:19, draw:8, lose:11,goals:{ for:61, against:46 }}, goalsDiff:15, points:65 },
  { team: { id: 548, name: "Villarreal",    logo: "https://media.api-sports.io/football/teams/548.png" }, all: { played:38, win:17, draw:9, lose:12,goals:{ for:58, against:51 }}, goalsDiff:7,  points:60 },
];

function makeFixture(id, homeId, homeName, homeLogo, awayId, awayName, awayLogo, homeG, awayG, status, elapsed, date, venue, leagueName, leagueLogo) {
  return {
    fixture: {
      id,
      date,
      status: { short: status, elapsed },
      venue: { city: venue },
    },
    league: { id: 39, name: leagueName, logo: leagueLogo, country: "England" },
    teams: {
      home: { id: homeId, name: homeName, logo: homeLogo },
      away: { id: awayId, name: awayName, logo: awayLogo },
    },
    goals: { home: homeG, away: awayG },
  };
}

const PL  = "";
const PL_LOGO = "https://media.api-sports.io/football/leagues/39.png";
const T = {
  LIV: [40,  "Liverpool",    "https://media.api-sports.io/football/teams/40.png"],
  ARS: [42,  "Arsenal",      "https://media.api-sports.io/football/teams/42.png"],
  MCI: [50,  "Man City",     "https://media.api-sports.io/football/teams/50.png"],
  CHE: [49,  "Chelsea",      "https://media.api-sports.io/football/teams/49.png"],
  TOT: [47,  "Tottenham",    "https://media.api-sports.io/football/teams/47.png"],
  MUN: [33,  "Man United",   "https://media.api-sports.io/football/teams/33.png"],
  NEW: [34,  "Newcastle",    "https://media.api-sports.io/football/teams/34.png"],
  AVL: [66,  "Aston Villa",  "https://media.api-sports.io/football/teams/66.png"],
  WHU: [48,  "West Ham",     "https://media.api-sports.io/football/teams/48.png"],
  BHA: [51,  "Brighton",     "https://media.api-sports.io/football/teams/51.png"],
};

export const MOCK_RECENT_MATCHES = [
  makeFixture(1001, ...T.LIV, ...T.ARS, 2, 0, "FT", null,  "2026-04-27T15:00:00Z", "Liverpool",   PL, PL_LOGO),
  makeFixture(1002, ...T.MCI, ...T.CHE, 3, 1, "FT", null,  "2026-04-27T17:30:00Z", "Manchester",  PL, PL_LOGO),
  makeFixture(1003, ...T.TOT, ...T.MUN, 1, 1, "FT", null,  "2026-04-26T14:00:00Z", "London",      PL, PL_LOGO),
  makeFixture(1004, ...T.NEW, ...T.AVL, 2, 2, "FT", null,  "2026-04-26T16:30:00Z", "Newcastle",   PL, PL_LOGO),
  makeFixture(1005, ...T.BHA, ...T.WHU, 1, 0, "FT", null,  "2026-04-25T14:00:00Z", "Brighton",    PL, PL_LOGO),
  makeFixture(1006, ...T.ARS, ...T.MCI, 0, 0, "FT", null,  "2026-04-20T16:30:00Z", "London",      PL, PL_LOGO),
  makeFixture(1007, ...T.CHE, ...T.TOT, 2, 1, "FT", null,  "2026-04-19T14:00:00Z", "London",      PL, PL_LOGO),
  makeFixture(1008, ...T.AVL, ...T.LIV, 1, 3, "FT", null,  "2026-04-19T16:30:00Z", "Birmingham",  PL, PL_LOGO),
  makeFixture(1009, ...T.LIV, ...T.MCI, 2, 1, "1H", 34,    "2026-05-03T15:00:00Z", "Liverpool",   PL, PL_LOGO),
  makeFixture(1010, ...T.ARS, ...T.CHE, 1, 0, "2H", 67,    "2026-05-03T17:30:00Z", "London",      PL, PL_LOGO),
];

export const MOCK_LIVE_MATCHES = MOCK_RECENT_MATCHES.filter(m =>
  ["1H","2H","HT"].includes(m.fixture.status.short)
);