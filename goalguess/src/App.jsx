import { useState, useMemo, useRef, useEffect } from "react";

// ------------------------------------------------------------------
// GOALGUESS — Daily Football Player Guessing Game (World Cup Edition)
// MVP v0.1 — data is editable, ages approximate for mid-2026
// ------------------------------------------------------------------

const FLAGS = {
  Argentina: "🇦🇷", Portugal: "🇵🇹", France: "🇫🇷", Norway: "🇳🇴",
  England: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", Brazil: "🇧🇷", Spain: "🇪🇸", Belgium: "🇧🇪",
  Egypt: "🇪🇬", Poland: "🇵🇱", Sweden: "🇸🇪", Ecuador: "🇪🇨",
  Germany: "🇩🇪", Netherlands: "🇳🇱", Hungary: "🇭🇺", Uruguay: "🇺🇾",
  "Türkiye": "🇹🇷", Croatia: "🇭🇷", USA: "🇺🇸", Morocco: "🇲🇦",
  Georgia: "🇬🇪", Italy: "🇮🇹", Nigeria: "🇳🇬", "South Korea": "🇰🇷",
  Slovenia: "🇸🇮", Senegal: "🇸🇳", Japan: "🇯🇵", Canada: "🇨🇦",
  Guinea: "🇬🇳",
};

const PLAYERS = [
  { n: "Lionel Messi", c: "Argentina", l: "MLS", club: "Inter Miami", p: "FW", a: 39 },
  { n: "Cristiano Ronaldo", c: "Portugal", l: "Saudi Pro League", club: "Al Nassr", p: "FW", a: 41 },
  { n: "Kylian Mbappé", c: "France", l: "La Liga", club: "Real Madrid", p: "FW", a: 27 },
  { n: "Erling Haaland", c: "Norway", l: "Premier League", club: "Man City", p: "FW", a: 25 },
  { n: "Jude Bellingham", c: "England", l: "La Liga", club: "Real Madrid", p: "MF", a: 23 },
  { n: "Vinícius Júnior", c: "Brazil", l: "La Liga", club: "Real Madrid", p: "FW", a: 26 },
  { n: "Rodri", c: "Spain", l: "Premier League", club: "Man City", p: "MF", a: 30 },
  { n: "Kevin De Bruyne", c: "Belgium", l: "Serie A", club: "Napoli", p: "MF", a: 35 },
  { n: "Mohamed Salah", c: "Egypt", l: "Premier League", club: "Liverpool", p: "FW", a: 34 },
  { n: "Harry Kane", c: "England", l: "Bundesliga", club: "Bayern Munich", p: "FW", a: 32 },
  { n: "Lamine Yamal", c: "Spain", l: "La Liga", club: "Barcelona", p: "FW", a: 18 },
  { n: "Pedri", c: "Spain", l: "La Liga", club: "Barcelona", p: "MF", a: 23 },
  { n: "Robert Lewandowski", c: "Poland", l: "La Liga", club: "Barcelona", p: "FW", a: 37 },
  { n: "Raphinha", c: "Brazil", l: "La Liga", club: "Barcelona", p: "FW", a: 29 },
  { n: "Bukayo Saka", c: "England", l: "Premier League", club: "Arsenal", p: "FW", a: 24 },
  { n: "Martin Ødegaard", c: "Norway", l: "Premier League", club: "Arsenal", p: "MF", a: 27 },
  { n: "Declan Rice", c: "England", l: "Premier League", club: "Arsenal", p: "MF", a: 27 },
  { n: "Viktor Gyökeres", c: "Sweden", l: "Premier League", club: "Arsenal", p: "FW", a: 28 },
  { n: "Phil Foden", c: "England", l: "Premier League", club: "Man City", p: "MF", a: 26 },
  { n: "Cole Palmer", c: "England", l: "Premier League", club: "Chelsea", p: "MF", a: 24 },
  { n: "Enzo Fernández", c: "Argentina", l: "Premier League", club: "Chelsea", p: "MF", a: 25 },
  { n: "Moisés Caicedo", c: "Ecuador", l: "Premier League", club: "Chelsea", p: "MF", a: 24 },
  { n: "Jamal Musiala", c: "Germany", l: "Bundesliga", club: "Bayern Munich", p: "MF", a: 23 },
  { n: "Florian Wirtz", c: "Germany", l: "Premier League", club: "Liverpool", p: "MF", a: 23 },
  { n: "Joshua Kimmich", c: "Germany", l: "Bundesliga", club: "Bayern Munich", p: "MF", a: 31 },
  { n: "Virgil van Dijk", c: "Netherlands", l: "Premier League", club: "Liverpool", p: "DF", a: 35 },
  { n: "Alisson Becker", c: "Brazil", l: "Premier League", club: "Liverpool", p: "GK", a: 33 },
  { n: "Dominik Szoboszlai", c: "Hungary", l: "Premier League", club: "Liverpool", p: "MF", a: 25 },
  { n: "Cody Gakpo", c: "Netherlands", l: "Premier League", club: "Liverpool", p: "FW", a: 27 },
  { n: "Alexis Mac Allister", c: "Argentina", l: "Premier League", club: "Liverpool", p: "MF", a: 27 },
  { n: "Thibaut Courtois", c: "Belgium", l: "La Liga", club: "Real Madrid", p: "GK", a: 34 },
  { n: "Antonio Rüdiger", c: "Germany", l: "La Liga", club: "Real Madrid", p: "DF", a: 33 },
  { n: "Trent Alexander-Arnold", c: "England", l: "La Liga", club: "Real Madrid", p: "DF", a: 27 },
  { n: "Federico Valverde", c: "Uruguay", l: "La Liga", club: "Real Madrid", p: "MF", a: 27 },
  { n: "Arda Güler", c: "Türkiye", l: "La Liga", club: "Real Madrid", p: "MF", a: 21 },
  { n: "Kenan Yıldız", c: "Türkiye", l: "Serie A", club: "Juventus", p: "FW", a: 21 },
  { n: "Hakan Çalhanoğlu", c: "Türkiye", l: "Serie A", club: "Inter Milan", p: "MF", a: 32 },
  { n: "Lautaro Martínez", c: "Argentina", l: "Serie A", club: "Inter Milan", p: "FW", a: 28 },
  { n: "Luka Modrić", c: "Croatia", l: "Serie A", club: "AC Milan", p: "MF", a: 40 },
  { n: "Christian Pulisic", c: "USA", l: "Serie A", club: "AC Milan", p: "FW", a: 27 },
  { n: "Weston McKennie", c: "USA", l: "Serie A", club: "Juventus", p: "MF", a: 27 },
  { n: "Folarin Balogun", c: "USA", l: "Ligue 1", club: "Monaco", p: "FW", a: 24 },
  { n: "Achraf Hakimi", c: "Morocco", l: "Ligue 1", club: "PSG", p: "DF", a: 27 },
  { n: "Ousmane Dembélé", c: "France", l: "Ligue 1", club: "PSG", p: "FW", a: 29 },
  { n: "Khvicha Kvaratskhelia", c: "Georgia", l: "Ligue 1", club: "PSG", p: "FW", a: 25 },
  { n: "Vitinha", c: "Portugal", l: "Ligue 1", club: "PSG", p: "MF", a: 26 },
  { n: "Gianluigi Donnarumma", c: "Italy", l: "Premier League", club: "Man City", p: "GK", a: 27 },
  { n: "Victor Osimhen", c: "Nigeria", l: "Süper Lig", club: "Galatasaray", p: "FW", a: 27 },
  { n: "Ederson", c: "Brazil", l: "Süper Lig", club: "Fenerbahçe", p: "GK", a: 32 },
  { n: "Julián Álvarez", c: "Argentina", l: "La Liga", club: "Atlético Madrid", p: "FW", a: 26 },
  { n: "Antoine Griezmann", c: "France", l: "La Liga", club: "Atlético Madrid", p: "FW", a: 35 },
  { n: "Son Heung-min", c: "South Korea", l: "MLS", club: "LAFC", p: "FW", a: 34 },
  { n: "Nico Williams", c: "Spain", l: "La Liga", club: "Athletic Club", p: "FW", a: 24 },
  { n: "Bruno Fernandes", c: "Portugal", l: "Premier League", club: "Man United", p: "MF", a: 31 },
  { n: "Benjamin Šeško", c: "Slovenia", l: "Premier League", club: "Man United", p: "FW", a: 23 },
  { n: "Darwin Núñez", c: "Uruguay", l: "Saudi Pro League", club: "Al-Hilal", p: "FW", a: 27 },
  { n: "Sadio Mané", c: "Senegal", l: "Saudi Pro League", club: "Al Nassr", p: "FW", a: 34 },
  { n: "Karim Benzema", c: "France", l: "Saudi Pro League", club: "Al-Ittihad", p: "FW", a: 38 },
  { n: "Kaoru Mitoma", c: "Japan", l: "Premier League", club: "Brighton", p: "FW", a: 29 },
  { n: "Alphonso Davies", c: "Canada", l: "Bundesliga", club: "Bayern Munich", p: "DF", a: 25 },
  { n: "Serhou Guirassy", c: "Guinea", l: "Bundesliga", club: "Dortmund", p: "FW", a: 30 },
];

const MAX_GUESSES = 8;
const LAUNCH = new Date(2026, 6, 6); // Jul 6 2026

function daysSinceLaunch() {
  const now = new Date();
  const a = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.round((a - LAUNCH) / 86400000));
}

// simple deterministic shuffle-pick so the daily player isn't just sequential
function dailyIndex(dayNum) {
  let h = (dayNum + 7) * 2654435761;
  h = (h ^ (h >>> 13)) >>> 0;
  return h % PLAYERS.length;
}

const POS_LABEL = { GK: "Goalkeeper", DF: "Defender", MF: "Midfielder", FW: "Forward" };

// ---- persistence (real site: localStorage is fine here) ----
function loadJSON(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}
function saveJSON(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}
const EMPTY_STATS = { played: 0, wins: 0, streak: 0, maxStreak: 0, lastWonGame: 0 };

export default function GoalGuess() {
  const dayNum = daysSinceLaunch();
  const gameNo = dayNum + 1;

  const [mode, setMode] = useState("daily"); // daily | practice
  const [practiceSeed, setPracticeSeed] = useState(0);
  const target = useMemo(() => {
    if (mode === "daily") return PLAYERS[dailyIndex(dayNum)];
    let h = ((practiceSeed + 13) * 40503) % PLAYERS.length;
    return PLAYERS[h];
  }, [mode, practiceSeed, dayNum]);

  const savedDaily = useMemo(
    () => loadJSON(`gg_day_${gameNo}`, null),
    [gameNo]
  );
  const [guesses, setGuesses] = useState(() =>
    savedDaily
      ? savedDaily.names
          .map((n) => PLAYERS.find((p) => p.n === n))
          .filter(Boolean)
      : []
  );
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState(savedDaily ? savedDaily.status : "playing");
  const [copied, setCopied] = useState(false);
  const [stats, setStats] = useState(() => loadJSON("gg_stats", EMPTY_STATS));
  const inputRef = useRef(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setGuesses([]);
    setStatus("playing");
    setQuery("");
    setCopied(false);
  }, [target]);

  // save daily progress so a refresh doesn't reset the puzzle
  useEffect(() => {
    if (mode !== "daily") return;
    saveJSON(`gg_day_${gameNo}`, {
      names: guesses.map((g) => g.n),
      status,
    });
  }, [guesses, status, mode, gameNo]);

  function recordResult(won) {
    if (mode !== "daily") return;
    setStats((prev) => {
      const keepStreak = won && prev.lastWonGame === gameNo - 1;
      const streak = won ? (keepStreak ? prev.streak + 1 : 1) : 0;
      const next = {
        played: prev.played + 1,
        wins: prev.wins + (won ? 1 : 0),
        streak,
        maxStreak: Math.max(prev.maxStreak, streak),
        lastWonGame: won ? gameNo : prev.lastWonGame,
      };
      saveJSON("gg_stats", next);
      return next;
    });
  }

  const guessedNames = new Set(guesses.map((g) => g.n));

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return PLAYERS.filter(
      (pl) =>
        !guessedNames.has(pl.n) &&
        (pl.n.toLowerCase().includes(q) ||
          pl.club.toLowerCase().includes(q) ||
          pl.c.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [query, guesses]);

  function feedback(guess) {
    return {
      nat: guess.c === target.c ? "hit" : "miss",
      lg: guess.l === target.l ? "hit" : "miss",
      club: guess.club === target.club ? "hit" : guess.l === target.l ? "near" : "miss",
      pos: guess.p === target.p ? "hit" : "miss",
      age:
        guess.a === target.a
          ? "hit"
          : Math.abs(guess.a - target.a) <= 2
          ? "near"
          : "miss",
      dir: guess.a === target.a ? "" : target.a > guess.a ? "↑" : "↓",
    };
  }

  function submitGuess(pl) {
    if (status !== "playing") return;
    const next = [...guesses, pl];
    setGuesses(next);
    setQuery("");
    setOpen(false);
    if (pl.n === target.n) {
      setStatus("won");
      recordResult(true);
    } else if (next.length >= MAX_GUESSES) {
      setStatus("lost");
      recordResult(false);
    }
  }

  function emojiFor(v) {
    return v === "hit" ? "🟩" : v === "near" ? "🟨" : "⬜";
  }

  function shareText() {
    const rows = guesses
      .map((g) => {
        const f = feedback(g);
        return (
          emojiFor(f.nat) + emojiFor(f.lg) + emojiFor(f.club) + emojiFor(f.pos) + emojiFor(f.age)
        );
      })
      .join("\n");
    const score = status === "won" ? `${guesses.length}/${MAX_GUESSES}` : `X/${MAX_GUESSES}`;
    const head =
      mode === "daily" ? `GoalGuess #${gameNo} ${score}` : `GoalGuess (practice) ${score}`;
    return `${head}\n\n${rows}`;
  }

  function copyShare() {
    const text = shareText();
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      done();
    } catch (e) {}
    document.body.removeChild(ta);
  }

  const remaining = MAX_GUESSES - guesses.length;

  // hint after 4 misses: first letter
  const showHint = status === "playing" && guesses.length >= 4;

  return (
    <div style={S.page}>
      <style>{CSS}</style>

      <header style={S.header}>
        <div style={S.eyebrow}>DAILY FOOTBALL GUESS · WORLD CUP EDITION</div>
        <h1 style={S.logo}>
          GOAL<span style={{ color: "#F2C14E" }}>GUESS</span>
        </h1>
        <div style={S.sub}>
          {mode === "daily" ? `Game #${gameNo}` : "Practice match"} · Guess the mystery player in{" "}
          {MAX_GUESSES} tries
        </div>
      </header>

      {/* legend */}
      <div style={S.legend}>
        <span><i style={{ ...S.dot, background: "#3E9B5F" }} /> exact</span>
        <span><i style={{ ...S.dot, background: "#D9A62E" }} /> close</span>
        <span><i style={{ ...S.dot, background: "#31463A" }} /> wrong</span>
        <span style={{ opacity: 0.7 }}>↑↓ = mystery player is older / younger</span>
      </div>

      {/* input */}
      {status === "playing" && (
        <div style={S.inputWrap}>
          <input
            ref={inputRef}
            style={S.input}
            value={query}
            placeholder={`Type a player name… (${remaining} ${remaining === 1 ? "guess" : "guesses"} left)`}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
          />
          {open && suggestions.length > 0 && (
            <div style={S.dropdown}>
              {suggestions.map((pl) => (
                <button key={pl.n} style={S.option} onClick={() => submitGuess(pl)}>
                  <span style={{ marginRight: 8 }}>{FLAGS[pl.c] || "🏳️"}</span>
                  <b>{pl.n}</b>
                  <span style={S.optionMeta}>{pl.club}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {showHint && (
        <div style={S.hint}>
          HINT — name starts with “{target.n[0]}” · position: {POS_LABEL[target.p]}
        </div>
      )}

      {/* column labels */}
      {guesses.length > 0 && (
        <div style={S.colHead}>
          <span style={{ flex: 1.6, textAlign: "left" }}>PLAYER</span>
          <span style={S.colCell}>NAT</span>
          <span style={S.colCell}>LEAGUE</span>
          <span style={S.colCell}>CLUB</span>
          <span style={S.colCell}>POS</span>
          <span style={S.colCell}>AGE</span>
        </div>
      )}

      {/* guesses */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {guesses.map((g, i) => {
          const f = feedback(g);
          return (
            <div key={g.n} className="row-in" style={S.row}>
              <div style={S.rowName}>
                <div style={{ fontWeight: 700 }}>{g.n}</div>
                <div style={S.rowMeta}>{g.club}</div>
              </div>
              <Tile v={f.nat} label={FLAGS[g.c] || g.c} delay={0} />
              <Tile v={f.lg} label={shortLeague(g.l)} delay={1} small />
              <Tile v={f.club} label={shortClub(g.club)} delay={2} small />
              <Tile v={f.pos} label={g.p} delay={3} />
              <Tile v={f.age} label={`${g.a}${f.dir}`} delay={4} />
            </div>
          );
        })}
      </div>

      {/* end state */}
      {status !== "playing" && (
        <div style={S.result}>
          <div style={S.resultTitle}>
            {status === "won" ? "⚽ GOOOAL!" : "🧤 SAVED — full time"}
          </div>
          <div style={S.resultPlayer}>
            {FLAGS[target.c]} {target.n}
          </div>
          <div style={S.resultMeta}>
            {target.club} · {target.l} · {POS_LABEL[target.p]} · {target.a} yrs
          </div>
          {mode === "daily" && (
            <div style={S.statsBar}>
              <span><b>{stats.played}</b> played</span>
              <span><b>{stats.played ? Math.round((stats.wins / stats.played) * 100) : 0}%</b> win rate</span>
              <span><b>{stats.streak}</b> streak 🔥</span>
              <span><b>{stats.maxStreak}</b> best</span>
            </div>
          )}
          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 18, flexWrap: "wrap" }}>
            <button style={S.shareBtn} onClick={copyShare}>
              {copied ? "COPIED ✓" : "SHARE RESULT"}
            </button>
            <button
              style={S.ghostBtn}
              onClick={() => {
                setMode("practice");
                setPracticeSeed((s) => s + 1);
              }}
            >
              PLAY PRACTICE MATCH
            </button>
            {mode === "practice" && (
              <button style={S.ghostBtn} onClick={() => setMode("daily")}>
                BACK TO DAILY
              </button>
            )}
          </div>
          {mode === "daily" && (
            <div style={S.comeback}>New mystery player at midnight. Come back tomorrow.</div>
          )}
        </div>
      )}

      <footer style={S.footer}>
        GoalGuess · unofficial fan game · player data approximate
      </footer>
    </div>
  );
}

function shortLeague(l) {
  const map = {
    "Premier League": "EPL",
    "La Liga": "LALIGA",
    "Serie A": "SERIE A",
    Bundesliga: "BUND.",
    "Ligue 1": "LIGUE 1",
    MLS: "MLS",
    "Saudi Pro League": "SAUDI",
    "Süper Lig": "SÜPER",
  };
  return map[l] || l;
}
function shortClub(c) {
  const map = {
    "Real Madrid": "RMA", Barcelona: "BAR", "Man City": "MCI", Arsenal: "ARS",
    Liverpool: "LIV", Chelsea: "CHE", "Bayern Munich": "BAY", "Inter Miami": "MIA",
    "Al Nassr": "ALN", Napoli: "NAP", "Inter Milan": "INT", "AC Milan": "MIL",
    Juventus: "JUV", PSG: "PSG", Monaco: "MON", "Atlético Madrid": "ATM",
    LAFC: "LAFC", "Athletic Club": "ATH", "Man United": "MUN", "Al-Hilal": "HIL",
    "Al-Ittihad": "ITT", Brighton: "BHA", Dortmund: "BVB", Galatasaray: "GS",
    "Fenerbahçe": "FB",
  };
  return map[c] || c.slice(0, 3).toUpperCase();
}

function Tile({ v, label, delay, small }) {
  const bg = v === "hit" ? "#3E9B5F" : v === "near" ? "#D9A62E" : "#31463A";
  const color = v === "miss" ? "#8FA697" : "#0E1A12";
  return (
    <span
      className="tile-in"
      style={{
        ...S.tile,
        background: bg,
        color,
        fontSize: small ? 10 : 13,
        animationDelay: `${delay * 0.12}s`,
      }}
    >
      {label}
    </span>
  );
}

const S = {
  page: {
    minHeight: "100vh",
    background: "radial-gradient(1200px 600px at 50% -10%, #16301F 0%, #0E1A12 55%)",
    color: "#E8F3E9",
    fontFamily: "'Barlow', 'Helvetica Neue', Arial, sans-serif",
    padding: "28px 14px 60px",
    maxWidth: 560,
    margin: "0 auto",
  },
  header: { textAlign: "center", marginBottom: 18 },
  eyebrow: {
    fontSize: 10, letterSpacing: "0.28em", color: "#8FA697", marginBottom: 6,
  },
  logo: {
    fontFamily: "'Barlow Condensed','Arial Narrow',sans-serif",
    fontSize: 52, fontWeight: 800, letterSpacing: "0.02em", margin: 0,
    lineHeight: 1,
  },
  sub: { fontSize: 13, color: "#A9BFAF", marginTop: 8 },
  legend: {
    display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap",
    fontSize: 11, color: "#A9BFAF", marginBottom: 16,
  },
  dot: {
    display: "inline-block", width: 9, height: 9, borderRadius: 2, marginRight: 5,
    verticalAlign: "middle",
  },
  inputWrap: { position: "relative", marginBottom: 14 },
  input: {
    width: "100%", boxSizing: "border-box", padding: "14px 16px",
    background: "#152A1C", border: "1px solid #2C4A36", borderRadius: 10,
    color: "#E8F3E9", fontSize: 16, outline: "none",
  },
  dropdown: {
    position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0,
    background: "#152A1C", border: "1px solid #2C4A36", borderRadius: 10,
    overflow: "hidden", zIndex: 20,
  },
  option: {
    display: "flex", alignItems: "center", width: "100%", textAlign: "left",
    padding: "11px 14px", background: "transparent", border: "none",
    borderBottom: "1px solid #1E3527", color: "#E8F3E9", fontSize: 14,
    cursor: "pointer",
  },
  optionMeta: { marginLeft: "auto", fontSize: 11, color: "#8FA697" },
  hint: {
    textAlign: "center", fontSize: 12, letterSpacing: "0.08em",
    color: "#F2C14E", marginBottom: 12,
  },
  colHead: {
    display: "flex", gap: 6, alignItems: "center", padding: "0 10px",
    fontSize: 9, letterSpacing: "0.14em", color: "#8FA697", marginBottom: 6,
  },
  colCell: { width: 52, textAlign: "center", flexShrink: 0 },
  row: {
    display: "flex", gap: 6, alignItems: "center",
    background: "#12241A", border: "1px solid #223B2C",
    borderRadius: 10, padding: "9px 10px",
  },
  rowName: { flex: 1.6, minWidth: 0, fontSize: 13 },
  rowMeta: { fontSize: 10, color: "#8FA697" },
  tile: {
    width: 52, height: 40, flexShrink: 0, borderRadius: 6,
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    fontWeight: 800, fontFamily: "'Barlow Condensed','Arial Narrow',sans-serif",
    letterSpacing: "0.04em",
  },
  result: {
    marginTop: 22, textAlign: "center", background: "#12241A",
    border: "1px solid #2C4A36", borderRadius: 14, padding: "24px 16px",
  },
  resultTitle: {
    fontFamily: "'Barlow Condensed','Arial Narrow',sans-serif",
    fontSize: 30, fontWeight: 800, color: "#F2C14E", letterSpacing: "0.03em",
  },
  resultPlayer: { fontSize: 20, fontWeight: 700, marginTop: 8 },
  resultMeta: { fontSize: 12, color: "#A9BFAF", marginTop: 4 },
  shareBtn: {
    background: "#F2C14E", color: "#0E1A12", border: "none", borderRadius: 8,
    padding: "12px 22px", fontWeight: 800, fontSize: 13, letterSpacing: "0.08em",
    cursor: "pointer",
    fontFamily: "'Barlow Condensed','Arial Narrow',sans-serif",
  },
  ghostBtn: {
    background: "transparent", color: "#E8F3E9", border: "1px solid #3E9B5F",
    borderRadius: 8, padding: "12px 18px", fontWeight: 700, fontSize: 12,
    letterSpacing: "0.08em", cursor: "pointer",
    fontFamily: "'Barlow Condensed','Arial Narrow',sans-serif",
  },
  comeback: { fontSize: 11, color: "#8FA697", marginTop: 14 },
  statsBar: {
    display: "flex", gap: 18, justifyContent: "center", flexWrap: "wrap",
    fontSize: 12, color: "#A9BFAF", marginTop: 14,
    paddingTop: 14, borderTop: "1px solid #223B2C",
  },
  footer: {
    textAlign: "center", fontSize: 10, color: "#5E7566", marginTop: 40,
    letterSpacing: "0.06em",
  },
};

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Barlow:wght@400;700&display=swap');
.tile-in { animation: flipIn .45s both cubic-bezier(.2,.7,.3,1); }
.row-in { animation: rowIn .3s both ease-out; }
@keyframes flipIn { from { transform: rotateX(90deg); opacity: 0; } to { transform: rotateX(0); opacity: 1; } }
@keyframes rowIn { from { transform: translateY(6px); opacity: 0; } to { transform: none; opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .tile-in, .row-in { animation: none; } }
button:hover { filter: brightness(1.1); }
`;
