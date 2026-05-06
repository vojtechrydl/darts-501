import { useState, useEffect, useRef } from 'react';
import { Undo2, Trophy, X, Plus, Target, ChevronRight, RotateCcw } from 'lucide-react';

// Standardní checkouty s double-out zakončením (2-170)
const CHECKOUTS = {
  170: ['T20', 'T20', 'BULL'], 167: ['T20', 'T19', 'BULL'], 164: ['T20', 'T18', 'BULL'],
  161: ['T20', 'T17', 'BULL'], 160: ['T20', 'T20', 'D20'], 158: ['T20', 'T20', 'D19'],
  157: ['T20', 'T19', 'D20'], 156: ['T20', 'T20', 'D18'], 155: ['T20', 'T19', 'D19'],
  154: ['T20', 'T18', 'D20'], 153: ['T20', 'T19', 'D18'], 152: ['T20', 'T20', 'D16'],
  151: ['T20', 'T17', 'D20'], 150: ['T20', 'T18', 'D18'], 149: ['T20', 'T19', 'D16'],
  148: ['T20', 'T16', 'D20'], 147: ['T20', 'T17', 'D18'], 146: ['T20', 'T18', 'D16'],
  145: ['T20', 'T15', 'D20'], 144: ['T20', 'T20', 'D12'], 143: ['T20', 'T17', 'D16'],
  142: ['T20', 'T14', 'D20'], 141: ['T20', 'T15', 'D18'], 140: ['T20', 'T20', 'D10'],
  139: ['T20', 'T13', 'D20'], 138: ['T20', 'T18', 'D12'], 137: ['T20', 'T19', 'D10'],
  136: ['T20', 'T20', 'D8'],  135: ['T20', 'T15', 'D15'], 134: ['T20', 'T14', 'D16'],
  133: ['T20', 'T19', 'D8'],  132: ['BULL', 'BULL', 'D16'], 131: ['T20', 'T13', 'D16'],
  130: ['T20', 'T20', 'D5'],  129: ['T19', 'T16', 'D12'], 128: ['T18', 'T14', 'D16'],
  127: ['T20', 'T17', 'D8'],  126: ['T19', 'T19', 'D6'],  125: ['BULL', 'T20', 'D5'],
  124: ['T20', 'T16', 'D8'],  123: ['T19', 'T16', 'D9'],  122: ['T18', 'T18', 'D7'],
  121: ['T20', 'T11', 'D14'], 120: ['T20', 'S20', 'D20'], 119: ['T19', 'T12', 'D13'],
  118: ['T20', 'S18', 'D20'], 117: ['T20', 'S17', 'D20'], 116: ['T20', 'S16', 'D20'],
  115: ['T20', 'S15', 'D20'], 114: ['T20', 'S14', 'D20'], 113: ['T20', 'S13', 'D20'],
  112: ['T20', 'S12', 'D20'], 111: ['T20', 'S11', 'D20'], 110: ['T20', 'S10', 'D20'],
  109: ['T20', 'S9', 'D20'],  108: ['T20', 'S8', 'D20'],  107: ['T19', 'S10', 'D20'],
  106: ['T20', 'S6', 'D20'],  105: ['T20', 'S5', 'D20'],  104: ['T18', 'S18', 'D16'],
  103: ['T19', 'S6', 'D20'],  102: ['T20', 'S10', 'D16'], 101: ['T17', 'S10', 'D20'],
  100: ['T20', 'D20'], 99: ['T19', 'S10', 'D16'], 98: ['T20', 'D19'], 97: ['T19', 'D20'],
  96: ['T20', 'D18'], 95: ['T19', 'D19'], 94: ['T18', 'D20'], 93: ['T19', 'D18'],
  92: ['T20', 'D16'], 91: ['T17', 'D20'], 90: ['T18', 'D18'], 89: ['T19', 'D16'],
  88: ['T20', 'D14'], 87: ['T17', 'D18'], 86: ['T18', 'D16'], 85: ['T15', 'D20'],
  84: ['T20', 'D12'], 83: ['T17', 'D16'], 82: ['BULL', 'D16'], 81: ['T19', 'D12'],
  80: ['T20', 'D10'], 79: ['T19', 'D11'], 78: ['T18', 'D12'], 77: ['T19', 'D10'],
  76: ['T20', 'D8'], 75: ['T17', 'D12'], 74: ['T14', 'D16'], 73: ['T19', 'D8'],
  72: ['T16', 'D12'], 71: ['T13', 'D16'], 70: ['T18', 'D8'], 69: ['T19', 'D6'],
  68: ['T20', 'D4'], 67: ['T17', 'D8'], 66: ['T10', 'D18'], 65: ['T19', 'D4'],
  64: ['T16', 'D8'], 63: ['T13', 'D12'], 62: ['T10', 'D16'], 61: ['T15', 'D8'],
  60: ['S20', 'D20'], 59: ['S19', 'D20'], 58: ['S18', 'D20'], 57: ['S17', 'D20'],
  56: ['S16', 'D20'], 55: ['S15', 'D20'], 54: ['S14', 'D20'], 53: ['S13', 'D20'],
  52: ['S12', 'D20'], 51: ['S11', 'D20'], 50: ['BULL'], 49: ['S9', 'D20'],
  48: ['S16', 'D16'], 47: ['S15', 'D16'], 46: ['S14', 'D16'], 45: ['S13', 'D16'],
  44: ['S12', 'D16'], 43: ['S11', 'D16'], 42: ['S10', 'D16'], 41: ['S9', 'D16'],
  40: ['D20'], 39: ['S7', 'D16'], 38: ['D19'], 37: ['S5', 'D16'], 36: ['D18'],
  35: ['S3', 'D16'], 34: ['D17'], 33: ['S1', 'D16'], 32: ['D16'], 31: ['S15', 'D8'],
  30: ['D15'], 29: ['S13', 'D8'], 28: ['D14'], 27: ['S11', 'D8'], 26: ['D13'],
  25: ['S9', 'D8'], 24: ['D12'], 23: ['S7', 'D8'], 22: ['D11'], 21: ['S5', 'D8'],
  20: ['D10'], 19: ['S3', 'D8'], 18: ['D9'], 17: ['S1', 'D8'], 16: ['D8'],
  15: ['S7', 'D4'], 14: ['D7'], 13: ['S5', 'D4'], 12: ['D6'], 11: ['S3', 'D4'],
  10: ['D5'], 9: ['S1', 'D4'], 8: ['D4'], 7: ['S3', 'D2'], 6: ['D3'], 5: ['S1', 'D2'],
  4: ['D2'], 3: ['S1', 'D1'], 2: ['D1'],
};

const FONT_LINK = 'https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Outfit:wght@300;400;500;600;700&display=swap';
const fDisp = { fontFamily: "'Oswald', sans-serif" };
const fBody = { fontFamily: "'Outfit', system-ui, sans-serif" };

// ===== ZJEDNODUŠENÉ ZAKONČENÍ =====
// Pro 'simple' mód: lze zakončit jakoukoliv šipkou (single, double, triple, bull).
// Bust nastává jen při přestřelení pod 0.
function simpleDartFinish(score) {
  // Vrací label šipky, která sama o sobě skóruje přesně `score`, nebo null.
  if (score >= 1 && score <= 20) return `S${score}`;
  if (score === 25) return '25';
  if (score === 50) return 'BULL';
  if (score % 2 === 0 && score >= 2 && score <= 40) return `D${score / 2}`;
  if (score % 3 === 0 && score >= 3 && score <= 60) return `T${score / 3}`;
  return null;
}

function simpleCheckout(score, dartsLeft) {
  if (score < 1 || dartsLeft < 1) return null;
  // 1-šipkové zakončení
  const f1 = simpleDartFinish(score);
  if (f1) return [f1];
  if (dartsLeft < 2) return null;
  // 2-šipkové: zkoušíme různé setup šipky + jedno-šipkový dohoz
  const setups = [
    ['T20', 60], ['T19', 57], ['T18', 54], ['T17', 51], ['T16', 48], ['T15', 45],
    ['BULL', 50],
    ['S20', 20], ['S19', 19], ['S18', 18], ['S17', 17],
    ['D20', 40], ['D19', 38], ['D18', 36], ['D16', 32],
    ['25', 25],
  ];
  for (const [label, value] of setups) {
    if (score - value >= 1) {
      const fin = simpleDartFinish(score - value);
      if (fin) return [label, fin];
    }
  }
  if (dartsLeft < 3) return null;
  // 3-šipkové: T20 (nebo BULL) + 2-šipkové dohození
  if (score > 60) {
    const rest = simpleCheckout(score - 60, 2);
    if (rest) return ['T20', ...rest];
  }
  if (score > 50) {
    const rest = simpleCheckout(score - 50, 2);
    if (rest) return ['BULL', ...rest];
  }
  return null;
}

export default function DartsScorer() {
  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_LINK}"]`)) return;
    const link = document.createElement('link');
    link.href = FONT_LINK;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  const [phase, setPhase] = useState('setup'); // setup | game | win
  const [gameMode, setGameMode] = useState('classic'); // 'classic' | 'simple'
  const [startScore, setStartScore] = useState(501); // 501 | 301 | 181
  const [playerNames, setPlayerNames] = useState(['', '']);
  const [players, setPlayers] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [turn, setTurn] = useState([]); // current darts
  const [mult, setMult] = useState('S');
  const [bust, setBust] = useState(false);
  const [winner, setWinner] = useState(null);
  const [flash, setFlash] = useState(null); // visual flash for actions

  const player = players[currentIdx];
  const turnSum = turn.reduce((s, d) => s + d.points, 0);
  const projected = player ? player.score - turnSum : 0;
  const dartsLeft = 3 - turn.length;
  let checkout = null;
  if (projected > 0) {
    if (gameMode === 'simple') {
      checkout = simpleCheckout(projected, dartsLeft);
    } else if (projected <= 170 && CHECKOUTS[projected] && CHECKOUTS[projected].length <= dartsLeft) {
      checkout = CHECKOUTS[projected];
    }
  }

  // ===== SETUP =====
  function updateName(i, val) {
    const next = [...playerNames];
    next[i] = val;
    setPlayerNames(next);
  }
  function addPlayerSlot() {
    if (playerNames.length >= 6) return;
    setPlayerNames([...playerNames, '']);
  }
  function removePlayerSlot(i) {
    if (playerNames.length <= 1) return;
    setPlayerNames(playerNames.filter((_, idx) => idx !== i));
  }
  function startGame() {
    const names = playerNames.map((n, i) => n.trim() || `Hráč ${i + 1}`);
    setPlayers(names.map(name => ({ name, score: startScore, turns: [] })));
    setCurrentIdx(0);
    setTurn([]);
    setMult('S');
    setBust(false);
    setWinner(null);
    setPhase('game');
  }

  // ===== GAME LOGIC =====
  // Sdílená logika pro přidání šipky (jakékoliv) — řeší výhru, bust, auto-advance.
  function appendDart(dart) {
    if (bust || turn.length >= 3 || !player) return;

    const newTurn = [...turn, dart];
    const newScore = player.score - newTurn.reduce((s, d) => s + d.points, 0);

    setTurn(newTurn);
    setMult('S');
    setFlash(dart.label);
    setTimeout(() => setFlash(null), 400);

    // VÍTĚZSTVÍ: skóre = 0
    // Klasická: poslední šipka musí být double (i bullseye, ten je D25)
    // Jednoduchá: jakákoliv poslední šipka stačí
    const isWin = newScore === 0 && (gameMode === 'simple' || dart.multiplier === 'D');
    if (isWin) {
      setTimeout(() => {
        setPlayers(prev => prev.map((p, i) =>
          i === currentIdx
            ? { ...p, score: 0, turns: [...p.turns, { darts: newTurn, total: p.score, bust: false }] }
            : p
        ));
        setWinner({ name: player.name, finalTurn: newTurn });
        setPhase('win');
      }, 700);
      return;
    }

    // BUST
    // Klasická: < 0, nebo = 1, nebo = 0 ale ne na double
    // Jednoduchá: jen < 0
    const isBust = gameMode === 'simple'
      ? newScore < 0
      : (newScore < 0 || newScore === 1 || newScore === 0);
    if (isBust) {
      setBust(true);
      setTimeout(() => commitTurn(newTurn, true), 1800);
      return;
    }

    // Auto-advance po 3 šipkách
    if (newTurn.length === 3) {
      setTimeout(() => commitTurn(newTurn, false), 700);
    }
  }

  function addDart(number) {
    if (bust || turn.length >= 3 || !player) return;

    let m = mult;
    // Bull (25) má jen single (25) a double (50). Triple bull neexistuje.
    if (number === 25 && m === 'T') m = 'D';
    if (number === 0) m = 'S';

    const points = number * (m === 'T' ? 3 : m === 'D' ? 2 : 1);
    const label = number === 0
      ? 'MIMO'
      : number === 25
        ? (m === 'D' ? 'BULL' : '25')
        : `${m}${number}`;

    appendDart({ number, multiplier: m, points, label });
  }

  function addBullseye() {
    appendDart({ number: 25, multiplier: 'D', points: 50, label: 'BULL' });
  }

  function commitTurn(turnToCommit, isBust) {
    const total = isBust ? 0 : turnToCommit.reduce((s, d) => s + d.points, 0);
    setPlayers(prev => prev.map((p, i) =>
      i === currentIdx
        ? { ...p, score: p.score - total, turns: [...p.turns, { darts: turnToCommit, total, bust: isBust }] }
        : p
    ));
    setTurn([]);
    setMult('S');
    setBust(false);
    setCurrentIdx(prev => (prev + 1) % players.length);
  }

  function undo() {
    if (bust) {
      setBust(false);
      setTurn(turn.slice(0, -1));
      return;
    }
    if (turn.length > 0) {
      setTurn(turn.slice(0, -1));
      return;
    }
    // Vrátit se k předchozímu hráči a zrušit jeho poslední kolo
    const prev = (currentIdx - 1 + players.length) % players.length;
    const prevP = players[prev];
    if (!prevP || !prevP.turns.length) return;
    const last = prevP.turns[prevP.turns.length - 1];
    setPlayers(arr => arr.map((p, i) =>
      i === prev ? { ...p, score: p.score + last.total, turns: p.turns.slice(0, -1) } : p
    ));
    setCurrentIdx(prev);
    setTurn([]);
  }

  function press180() {
    if (turn.length > 0 || bust || !player) return;
    if (player.score < 180) return;
    const dart = { number: 20, multiplier: 'T', points: 60, label: 'T20' };
    const newTurn = [dart, dart, dart];
    setTurn(newTurn);
    setMult('S');
    setFlash('180!');
    setTimeout(() => setFlash(null), 700);
    const newScore = player.score - 180;

    // V jednoduchém módu: 180 přesně = výhra
    if (newScore === 0 && gameMode === 'simple') {
      setTimeout(() => {
        setPlayers(prev => prev.map((p, i) =>
          i === currentIdx
            ? { ...p, score: 0, turns: [...p.turns, { darts: newTurn, total: p.score, bust: false }] }
            : p
        ));
        setWinner({ name: player.name, finalTurn: newTurn });
        setPhase('win');
      }, 700);
      return;
    }

    // Bust:
    // Klasická: < 2 (tedy 0 nebo 1) — 0 protože poslední T20 není double, 1 protože nelze zakončit
    // Jednoduchá: < 0 (180 nikdy není bust v simple, max je přesně 180)
    const isBust = gameMode === 'simple' ? newScore < 0 : newScore < 2;
    if (isBust) {
      setBust(true);
      setTimeout(() => commitTurn(newTurn, true), 1800);
    } else {
      setTimeout(() => commitTurn(newTurn, false), 1000);
    }
  }

  function newGame() {
    setPhase('setup');
    setPlayers([]);
    setTurn([]);
    setMult('S');
    setBust(false);
    setWinner(null);
  }

  // ===== AVERAGES =====
  function avgFor(p) {
    if (!p.turns.length) return 0;
    const totalPoints = p.turns.reduce((s, t) => s + t.total, 0);
    const totalDarts = p.turns.reduce((s, t) => s + t.darts.length, 0);
    if (!totalDarts) return 0;
    return ((totalPoints / totalDarts) * 3).toFixed(1);
  }

  // ============================================================
  // RENDER
  // ============================================================
  if (phase === 'setup') {
    return (
      <div className="min-h-screen w-full bg-stone-950 text-stone-100 flex flex-col" style={fBody}>
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
             style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, #d4a548 0%, transparent 50%), radial-gradient(circle at 80% 70%, #a83232 0%, transparent 50%)' }} />
        <div className="relative flex-1 flex flex-col items-center px-6 pt-12 pb-8 max-w-md mx-auto w-full">
          <div className="flex items-center gap-3 mb-2">
            <Target className="w-7 h-7 text-amber-400" strokeWidth={2.5} />
            <h1 className="text-5xl tracking-tight" style={{ ...fDisp, fontWeight: 700, letterSpacing: '-0.02em' }}>
              <span className="text-amber-400">501</span>
              <span className="text-stone-100"> šipky</span>
            </h1>
          </div>
          <p className="text-stone-400 text-sm mb-8 tracking-wide uppercase" style={{ letterSpacing: '0.15em' }}>
            Rychlé počítání skóre
          </p>

          {/* Výběr startovací hodnoty */}
          <div className="w-full mb-4">
            <div className="text-stone-400 text-xs uppercase tracking-widest mb-2 px-1" style={{ letterSpacing: '0.2em' }}>
              Hra
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[501, 301, 181].map(val => (
                <button
                  key={val}
                  onClick={() => setStartScore(val)}
                  className={`py-3 rounded-xl border-2 transition-all ${
                    startScore === val
                      ? 'bg-amber-400/15 border-amber-400 text-amber-300'
                      : 'bg-stone-900 border-stone-800 text-stone-400 active:border-stone-700'
                  }`}
                  style={fDisp}
                >
                  <div className="text-2xl font-bold tracking-wider">{val}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Výběr módu */}
          <div className="w-full mb-6">
            <div className="text-stone-400 text-xs uppercase tracking-widest mb-2 px-1" style={{ letterSpacing: '0.2em' }}>
              Mód hry
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setGameMode('classic')}
                className={`py-3 px-3 rounded-xl border-2 text-left transition-all ${
                  gameMode === 'classic'
                    ? 'bg-amber-400/15 border-amber-400 text-amber-300'
                    : 'bg-stone-900 border-stone-800 text-stone-400 active:border-stone-700'
                }`}
              >
                <div className="text-base font-bold uppercase tracking-wider" style={fDisp}>Klasická</div>
                <div className="text-[10px] opacity-70 leading-tight mt-0.5">Zakončit jen na double nebo bullseye</div>
              </button>
              <button
                onClick={() => setGameMode('simple')}
                className={`py-3 px-3 rounded-xl border-2 text-left transition-all ${
                  gameMode === 'simple'
                    ? 'bg-amber-400/15 border-amber-400 text-amber-300'
                    : 'bg-stone-900 border-stone-800 text-stone-400 active:border-stone-700'
                }`}
              >
                <div className="text-base font-bold uppercase tracking-wider" style={fDisp}>Jednoduchá</div>
                <div className="text-[10px] opacity-70 leading-tight mt-0.5">Zakončit jakoukoliv šipkou</div>
              </button>
            </div>
          </div>

          <div className="w-full space-y-3 mb-6">
            <div className="text-stone-400 text-xs uppercase tracking-widest mb-2 px-1" style={{ letterSpacing: '0.2em' }}>
              Hráči
            </div>
            {playerNames.map((name, i) => (
              <div key={i} className="flex gap-2 items-center">
                <div className="text-amber-400/70 text-2xl font-bold w-7 text-center" style={fDisp}>
                  {i + 1}
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => updateName(i, e.target.value)}
                  placeholder={`Hráč ${i + 1}`}
                  maxLength={14}
                  className="flex-1 bg-stone-900/80 border border-stone-800 rounded-lg px-4 py-3 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400/60 focus:bg-stone-900 text-lg"
                  style={fBody}
                />
                {playerNames.length > 1 && (
                  <button
                    onClick={() => removePlayerSlot(i)}
                    className="w-11 h-11 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-500 active:bg-stone-800 active:text-red-400"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            ))}

            {playerNames.length < 6 && (
              <button
                onClick={addPlayerSlot}
                className="w-full py-3 rounded-lg border border-dashed border-stone-700 text-stone-500 active:bg-stone-900 active:text-stone-300 flex items-center justify-center gap-2 mt-2"
              >
                <Plus className="w-5 h-5" />
                <span className="uppercase tracking-wider text-sm">Přidat hráče</span>
              </button>
            )}
          </div>

          <div className="flex-1" />

          <button
            onClick={startGame}
            className="w-full py-5 rounded-2xl bg-amber-400 text-stone-950 active:bg-amber-500 active:scale-[0.98] transition-transform flex items-center justify-center gap-3 shadow-lg shadow-amber-400/20"
            style={fDisp}
          >
            <span className="text-2xl font-bold tracking-wider uppercase">Začít hru</span>
            <ChevronRight className="w-7 h-7" strokeWidth={3} />
          </button>

          <p className="text-stone-600 text-xs mt-6 text-center leading-relaxed">
            {gameMode === 'classic'
              ? <>Hráč začíná na {startScore} a musí přesně sejít na 0,<br />poslední šipka musí být double nebo bullseye.</>
              : <>Hráč začíná na {startScore} a musí přesně sejít na 0<br />jakoukoliv šipkou. Bust jen při přestřelení.</>}
          </p>
        </div>
      </div>
    );
  }

  if (phase === 'win' && winner) {
    return (
      <div className="min-h-screen w-full bg-stone-950 text-stone-100 flex flex-col items-center justify-center px-6" style={fBody}>
        <div className="absolute inset-0 opacity-10 pointer-events-none"
             style={{ backgroundImage: 'radial-gradient(circle at 50% 30%, #d4a548 0%, transparent 60%)' }} />
        <div className="relative flex flex-col items-center max-w-md w-full">
          <Trophy className="w-20 h-20 text-amber-400 mb-4" strokeWidth={1.5} />
          <p className="text-stone-400 uppercase tracking-[0.3em] text-sm mb-2">Vítěz</p>
          <h1 className="text-7xl text-amber-400 mb-2 text-center break-words" style={{ ...fDisp, fontWeight: 700 }}>
            {winner.name.toUpperCase()}
          </h1>
          <p className="text-stone-500 text-lg mb-10">vyhrává!</p>

          <div className="w-full bg-stone-900/60 border border-stone-800 rounded-xl p-4 mb-8">
            <p className="text-stone-500 text-xs uppercase tracking-widest mb-3 text-center">Vítězný hod</p>
            <div className="flex justify-center gap-3">
              {winner.finalTurn.map((d, i) => (
                <div key={i} className="px-4 py-3 bg-stone-950 border border-amber-400/40 rounded-lg min-w-[70px] text-center">
                  <div className="text-amber-400 text-xl font-bold" style={fDisp}>{d.label}</div>
                  <div className="text-stone-500 text-xs mt-0.5">{d.points} b.</div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={newGame}
            className="w-full py-4 rounded-2xl bg-amber-400 text-stone-950 active:bg-amber-500 active:scale-[0.98] flex items-center justify-center gap-2"
            style={fDisp}
          >
            <RotateCcw className="w-5 h-5" strokeWidth={3} />
            <span className="text-xl font-bold tracking-wider uppercase">Nová hra</span>
          </button>
        </div>
      </div>
    );
  }

  // ===== GAME PHASE =====
  const slots = [0, 1, 2].map(i => turn[i] || null);

  return (
    <div className="min-h-screen w-full bg-stone-950 text-stone-100 flex flex-col select-none" style={fBody}>
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 pb-2 border-b border-stone-900"
        style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}
      >
        <button
          onClick={newGame}
          className="text-stone-500 active:text-stone-300 text-xs uppercase tracking-widest px-2 py-1"
        >
          Konec
        </button>
        <div className="flex items-center gap-1.5">
          <Target className="w-4 h-4 text-amber-400" strokeWidth={2.5} />
          <span className="text-amber-400 text-sm font-bold tracking-widest" style={fDisp}>{startScore}</span>
          {gameMode === 'simple' && (
            <span className="text-stone-500 text-[10px] uppercase tracking-widest ml-1">easy</span>
          )}
        </div>
        <button
          onClick={undo}
          className="flex items-center gap-1.5 text-stone-300 active:text-amber-400 px-2 py-1"
        >
          <Undo2 className="w-5 h-5" strokeWidth={2.5} />
          <span className="text-xs uppercase tracking-widest">Zpět</span>
        </button>
      </div>

      {/* Score area */}
      <div className="px-3 pt-3 pb-2">
        {/* Sjednocený scoreboard — aktivní hráč velký + avg, ostatní jako chipy */}
        <div className="flex gap-1.5 mb-3 overflow-x-auto -mx-3 px-3 pb-0.5">
          {players.map((p, i) => {
            const isActive = i === currentIdx;
            if (isActive) {
              return (
                <div
                  key={i}
                  className="flex-grow min-w-0 px-3 py-1.5 bg-amber-400/10 border-2 border-amber-400/60 rounded-xl"
                >
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="text-amber-300 text-base uppercase tracking-widest truncate" style={{ ...fDisp, fontWeight: 600 }}>
                      ▸ {p.name}
                    </span>
                    <span className="text-stone-400 text-[10px] uppercase tracking-widest whitespace-nowrap">
                      avg {avgFor(p)}
                    </span>
                  </div>
                  <div className="text-amber-300 text-2xl font-bold leading-none" style={fDisp}>
                    {p.score}
                  </div>
                </div>
              );
            }
            return (
              <div
                key={i}
                className="flex-shrink-0 px-2.5 py-1.5 bg-stone-900/70 border border-stone-800 rounded-xl"
              >
                <div className="text-stone-400 text-[10px] uppercase tracking-widest truncate leading-tight max-w-[80px]">
                  {p.name}
                </div>
                <div className="text-stone-300 text-lg font-bold leading-tight" style={fDisp}>
                  {p.score}
                </div>
              </div>
            );
          })}
        </div>

        {/* Big score display */}
        <div className={`relative flex items-center justify-center py-2 rounded-2xl ${
          bust ? 'bg-red-950/40' : 'bg-stone-900/40'
        } border ${bust ? 'border-red-500/50' : 'border-stone-800'} transition-colors`}>
          {bust ? (
            <div className="py-3 text-center">
              <div className="text-red-500 text-5xl tracking-widest font-bold" style={fDisp}>BUST</div>
              <div className="text-red-300/70 text-xs mt-1 uppercase tracking-wider">Kolo se nepočítá</div>
            </div>
          ) : (
            <div className="text-center">
              <div className={`text-8xl leading-none ${projected <= 170 && projected > 1 ? 'text-amber-400' : 'text-stone-100'}`}
                   style={{ ...fDisp, fontWeight: 700, letterSpacing: '-0.04em' }}>
                {projected}
              </div>
              {turnSum > 0 && (
                <div className="text-stone-500 text-xs mt-1 uppercase tracking-widest">
                  −{turnSum} v tomto kole
                </div>
              )}
            </div>
          )}
        </div>

        {/* Turn slots */}
        <div className="flex gap-2 mt-3">
          {slots.map((d, i) => (
            <div key={i} className={`flex-1 py-2 rounded-lg text-center border transition-all ${
              d
                ? d.multiplier === 'T'
                  ? 'bg-amber-400/15 border-amber-400/50 text-amber-300'
                  : d.multiplier === 'D'
                    ? 'bg-red-500/15 border-red-500/50 text-red-300'
                    : 'bg-stone-800/60 border-stone-700 text-stone-200'
                : 'bg-stone-900/40 border-stone-800 text-stone-700'
            }`}>
              <div className="text-lg font-bold tracking-wide" style={fDisp}>
                {d ? d.label : '—'}
              </div>
              <div className="text-[10px] uppercase tracking-widest opacity-70">
                {d ? `${d.points}` : `šipka ${i + 1}`}
              </div>
            </div>
          ))}
        </div>

        {/* Checkout suggestion */}
        {checkout && checkout.length > 0 && !bust && (
          <div className="mt-2 py-1.5 px-3 bg-amber-400/10 border border-amber-400/30 rounded-lg flex items-center gap-2">
            <span className="text-amber-400 text-[10px] uppercase tracking-widest font-bold">Checkout</span>
            <span className="text-amber-300 text-sm font-medium">
              {checkout.join(' → ')}
            </span>
          </div>
        )}
      </div>

      {/* Number grid */}
      <div className="flex-1 flex flex-col px-3 pb-3 gap-1.5 min-h-0">
        {/* Numbers 16-20, 11-15, 6-10, 1-5 (high numbers on top for thumb) */}
        {[[20, 19, 18, 17, 16], [15, 14, 13, 12, 11], [10, 9, 8, 7, 6], [5, 4, 3, 2, 1]].map((row, ri) => (
          <div key={ri} className="flex gap-1.5 flex-1">
            {row.map(n => {
              const disabled = bust || turn.length >= 3;
              return (
                <button
                  key={n}
                  disabled={disabled}
                  onClick={() => addDart(n)}
                  className={`flex-1 rounded-lg flex items-center justify-center transition-all ${
                    disabled
                      ? 'bg-stone-900/50 text-stone-700'
                      : mult === 'T'
                        ? 'bg-stone-900 text-stone-100 border border-amber-400/30 active:bg-amber-400/20 active:border-amber-400 active:scale-95'
                        : mult === 'D'
                          ? 'bg-stone-900 text-stone-100 border border-red-500/30 active:bg-red-500/20 active:border-red-500 active:scale-95'
                          : 'bg-stone-900 text-stone-100 border border-stone-800 active:bg-stone-800 active:scale-95'
                  }`}
                  style={{ ...fDisp, fontWeight: 600 }}
                >
                  <span className="text-2xl">{n}</span>
                </button>
              );
            })}
          </div>
        ))}

        {/* Bottom row: Bull(25)/BE(50), Mimo, 180 */}
        <div className="flex gap-1.5 flex-1">
          {/* Bull tile split: 25 (2/3) + 50 bullseye (1/3) */}
          <div className="flex-1 flex gap-1">
            <button
              disabled={bust || turn.length >= 3}
              onClick={() => addDart(25)}
              className={`flex-[2] rounded-lg border transition-all ${
                bust || turn.length >= 3
                  ? 'bg-stone-900/50 text-stone-700 border-stone-800'
                  : mult === 'D'
                    ? 'bg-stone-900 border-red-500/40 text-red-300 active:bg-stone-800 active:scale-95'
                    : 'bg-stone-900 border-stone-800 text-stone-100 active:bg-stone-800 active:scale-95'
              }`}
              style={fDisp}
            >
              <span className="text-xl font-bold tracking-wider">
                {mult === 'D' ? 'BULL' : '25'}
              </span>
              <div className="text-[9px] uppercase tracking-widest opacity-60 mt-0.5">
                {mult === 'D' ? '50' : 'Bull'}
              </div>
            </button>
            <button
              disabled={bust || turn.length >= 3}
              onClick={addBullseye}
              className={`flex-1 rounded-lg border border-stone-800 transition-all ${
                bust || turn.length >= 3
                  ? 'bg-stone-900/50 text-stone-700'
                  : 'bg-stone-900 text-red-300 active:bg-stone-800 active:scale-95'
              }`}
              style={fDisp}
            >
              <span className="text-xl font-bold tracking-wider">50</span>
              <div className="text-[9px] uppercase tracking-widest opacity-70 mt-0.5">BE</div>
            </button>
          </div>

          <button
            disabled={bust || turn.length >= 3}
            onClick={() => addDart(0)}
            className={`flex-1 rounded-lg border transition-all ${
              bust || turn.length >= 3
                ? 'bg-stone-900/50 text-stone-700 border-stone-800'
                : 'bg-stone-900 border-stone-800 text-stone-400 active:bg-stone-800 active:scale-95'
            }`}
            style={fDisp}
          >
            <span className="text-xl font-bold tracking-wider">MIMO</span>
            <div className="text-[9px] uppercase tracking-widest opacity-60 mt-0.5">0 b.</div>
          </button>

          <button
            disabled={bust || turn.length > 0 || !player || player.score < 180}
            onClick={press180}
            className={`flex-1 rounded-lg border transition-all ${
              bust || turn.length > 0 || !player || player.score < 180
                ? 'bg-stone-900/50 text-stone-700 border-stone-800'
                : 'bg-stone-900 border-stone-800 text-amber-300 active:bg-stone-800 active:scale-95'
            }`}
            style={fDisp}
          >
            <span className="text-2xl font-bold tracking-wider">180</span>
            <div className="text-[9px] uppercase tracking-widest opacity-70 mt-0.5">Maximum</div>
          </button>
        </div>
      </div>

      {/* Multiplier toggle */}
      <div
        className="px-3 pt-1"
        style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
      >
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { key: 'S', label: 'Single', sub: '×1' },
            { key: 'D', label: 'Double', sub: '×2' },
            { key: 'T', label: 'Triple', sub: '×3' },
          ].map(opt => {
            const active = mult === opt.key;
            const accent = opt.key === 'T' ? 'amber' : opt.key === 'D' ? 'red' : 'stone';
            return (
              <button
                key={opt.key}
                onClick={() => setMult(opt.key)}
                className={`py-3 rounded-xl border-2 transition-all ${
                  active
                    ? opt.key === 'T'
                      ? 'bg-amber-400 border-amber-400 text-stone-950'
                      : opt.key === 'D'
                        ? 'bg-red-500 border-red-500 text-white'
                        : 'bg-stone-100 border-stone-100 text-stone-950'
                    : opt.key === 'T'
                      ? 'bg-stone-900 border-stone-800 text-amber-400/70 active:border-amber-400/50'
                      : opt.key === 'D'
                        ? 'bg-stone-900 border-stone-800 text-red-400/70 active:border-red-500/50'
                        : 'bg-stone-900 border-stone-800 text-stone-400 active:border-stone-700'
                }`}
                style={fDisp}
              >
                <div className="text-xl font-bold tracking-wider uppercase">{opt.label}</div>
                <div className={`text-xs mt-0.5 opacity-70 ${active ? '' : 'opacity-50'}`}>{opt.sub}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Flash overlay */}
      {flash && (
        <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-50">
          <div className="text-amber-400/30 text-9xl font-bold animate-pulse" style={fDisp}>
            {flash}
          </div>
        </div>
      )}
    </div>
  );
}
