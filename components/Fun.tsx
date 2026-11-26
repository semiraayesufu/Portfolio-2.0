'use client';
/* Fun: noughts and crosses against the computer, then a deck of easy riddles. */
import { useEffect, useState } from 'react';

/* ---------- Noughts and crosses ---------- */
type Cell = 'X' | 'O' | null;
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const winner = (b: Cell[]) => {
  for (const [a, c, d] of LINES) if (b[a] && b[a] === b[c] && b[a] === b[d]) return { who: b[a], line: [a, c, d] };
  return null;
};
const free = (b: Cell[]) => b.map((v, i) => (v ? -1 : i)).filter(i => i >= 0);

function minimax(b: Cell[], turn: 'X' | 'O'): number {
  const w = winner(b);
  if (w) return w.who === 'O' ? 1 : -1;
  if (!free(b).length) return 0;
  const scores = free(b).map(i => { const n = [...b]; n[i] = turn; return minimax(n, turn === 'O' ? 'X' : 'O'); });
  return turn === 'O' ? Math.max(...scores) : Math.min(...scores);
}

/* The computer plays well, but slips now and then so a win stays possible. */
function computerMove(b: Cell[]) {
  const options = free(b);
  if (Math.random() < 0.28) return options[Math.floor(Math.random() * options.length)];
  let best = options[0], bestScore = -Infinity;
  for (const i of options) { const n = [...b]; n[i] = 'O'; const s = minimax(n, 'X'); if (s > bestScore) { bestScore = s; best = i; } }
  return best;
}

function Noughts() {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [score, setScore] = useState({ you: 0, me: 0, draw: 0 });
  const [thinking, setThinking] = useState(false);
  const w = winner(board);
  const full = !free(board).length;
  const over = !!w || full;

  useEffect(() => {
    if (!over) return;
    setScore(s => (w ? (w.who === 'X' ? { ...s, you: s.you + 1 } : { ...s, me: s.me + 1 }) : { ...s, draw: s.draw + 1 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [over]);

  const play = (i: number) => {
    if (board[i] || over || thinking) return;
    const next = [...board]; next[i] = 'X'; setBoard(next);
    if (winner(next) || !free(next).length) return;
    setThinking(true);
    setTimeout(() => { const m = computerMove(next); const after = [...next]; after[m] = 'O'; setBoard(after); setThinking(false); }, 420);
  };

  const status = w ? (w.who === 'X' ? 'You win. Nicely done.' : 'I win this round.') : full ? 'A draw. Go again?' : thinking ? 'My move…' : 'Your move. You’re X.';

  return (
    <section className="fun-card" aria-labelledby="ttt-h">
      <div className="fun-card-head">
        <h2 id="ttt-h">Noughts and crosses</h2>
        <p className="fun-score" aria-label={`You ${score.you}, me ${score.me}, draws ${score.draw}`}>
          <span>You <b>{score.you}</b></span><span>Me <b>{score.me}</b></span><span>Draws <b>{score.draw}</b></span>
        </p>
      </div>
      <div className="ttt" role="grid" aria-label="Noughts and crosses board">
        {board.map((v, i) => (
          <button key={i} type="button" className={`ttt-cell${w?.line.includes(i) ? ' win' : ''}${v ? ' ' + v.toLowerCase() : ''}`}
            onClick={() => play(i)} disabled={!!v || over || thinking} aria-label={v ? `Square ${i + 1}, ${v}` : `Square ${i + 1}, empty`}>
            {v === 'X' && <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M10 10l20 20M30 10L10 30" /></svg>}
            {v === 'O' && <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="12" /></svg>}
          </button>
        ))}
      </div>
      <div className="fun-foot">
        <p className="fun-status" aria-live="polite">{status}</p>
        <button type="button" className="fun-btn" onClick={() => setBoard(Array(9).fill(null))}>{over ? 'Play again' : 'Restart'}</button>
      </div>
    </section>
  );
}

/* ---------- Riddles ---------- */
type Riddle = { cat: string; q: string; a: string; k: string[] };
const norm = (t: string) => t.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const RIDDLES: Riddle[] = [
  { cat: 'Movies', q: 'I’m a toy cowboy, and my best friend is a space ranger who thinks he can fly. Who am I?', a: 'Woody, from Toy Story', k: ['woody'] },
  { cat: 'Movies', q: 'This 1997 film is about a ship everyone said could never sink.', a: 'Titanic', k: ['titanic'] },
  { cat: 'Movies', q: 'A lion cub runs away from home, then returns to take his place as king.', a: 'The Lion King', k: ['lion king'] },
  { cat: 'Movies', q: 'She can turn anything to ice and builds herself a palace on a mountain.', a: 'Elsa, from Frozen', k: ['elsa', 'frozen'] },
  { cat: 'Movies', q: 'A king of Wakanda gets his powers from a heart-shaped herb.', a: 'Black Panther', k: ['black panther', 'panther'] },
  { cat: 'Comedy', q: 'Why did the scarecrow win an award?', a: 'He was outstanding in his field', k: ['outstanding'] },
  { cat: 'Comedy', q: 'What do you call a fake noodle?', a: 'An impasta', k: ['impasta', 'im pasta'] },
  { cat: 'Comedy', q: 'Why don’t eggs tell jokes?', a: 'They’d crack each other up', k: ['crack'] },
  { cat: 'Comedy', q: 'What do you call a bear with no teeth?', a: 'A gummy bear', k: ['gummy'] },
  { cat: 'Comedy', q: 'Why did the maths book look sad?', a: 'It had too many problems', k: ['problem'] },
  { cat: 'General knowledge', q: 'What has keys but can’t open a single lock?', a: 'A piano', k: ['piano'] },
  { cat: 'General knowledge', q: 'What has hands but can’t clap?', a: 'A clock', k: ['clock', 'watch'] },
  { cat: 'General knowledge', q: 'Which month has 28 days?', a: 'All of them', k: ['all'] },
  { cat: 'General knowledge', q: 'What is the largest ocean on Earth?', a: 'The Pacific', k: ['pacific'] },
  { cat: 'General knowledge', q: 'What gets wetter the more it dries?', a: 'A towel', k: ['towel'] },
  { cat: 'Wordplay', q: 'What word is always spelled wrong in the dictionary?', a: '“Wrong”', k: ['wrong'] },
  { cat: 'Wordplay', q: 'I’m tall when I’m young and short when I’m old. What am I?', a: 'A candle', k: ['candle'] },
  { cat: 'Wordplay', q: 'What has a neck but no head?', a: 'A bottle', k: ['bottle'] },
  { cat: 'Wordplay', q: 'What has to be broken before you can use it?', a: 'An egg', k: ['egg'] },
  { cat: 'Food', q: 'Which West African rice dish starts friendly arguments between Nigerians and Ghanaians?', a: 'Jollof rice', k: ['jollof'] },
  { cat: 'Food', q: 'I’m yellow, I’m curved, and monkeys love me.', a: 'A banana', k: ['banana'] },
  { cat: 'Food', q: 'You throw away my outside, cook my inside, eat my outside and throw away my inside.', a: 'Corn on the cob', k: ['corn'] },
  { cat: 'Food', q: 'Which fruit has its seeds on the outside?', a: 'A strawberry', k: ['strawberr'] },
];
const CATS = ['All', 'Movies', 'Comedy', 'General knowledge', 'Wordplay', 'Food'];

function Riddles() {
  const [cat, setCat] = useState('All');
  const [order, setOrder] = useState<number[]>(() => RIDDLES.map((_, i) => i));
  const [at, setAt] = useState(0);
  const [shown, setShown] = useState(false);
  const [guess, setGuess] = useState('');
  const [verdict, setVerdict] = useState<'' | 'right' | 'wrong'>('');

  /* shuffle after mount so the first render matches the static page */
  useEffect(() => {
    const pool = RIDDLES.map((r, i) => i).filter(i => cat === 'All' || RIDDLES[i].cat === cat);
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    setOrder(pool); setAt(0); setShown(false); setGuess(''); setVerdict('');
  }, [cat]);

  const r = RIDDLES[order[at] ?? 0];
  const next = () => { setAt(v => (v + 1) % order.length); setShown(false); setGuess(''); setVerdict(''); };
  const check = () => {
    const g = norm(guess); if (!g) return;
    const ok = r.k.some(k => (' ' + g + ' ').includes(' ' + k) || (k.length > 4 && g.includes(k)));
    setVerdict(ok ? 'right' : 'wrong'); if (ok) setShown(true);
  };

  return (
    <section className="fun-card" aria-labelledby="rd-h">
      <div className="fun-card-head">
        <h2 id="rd-h">Riddles</h2>
        <p className="fun-count">{at + 1} of {order.length}</p>
      </div>
      <div className="rd-cats" role="group" aria-label="Riddle category">
        {CATS.map(c => <button key={c} type="button" className={`pbar-tab${cat === c ? ' on' : ''}`} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="rd-card">
        <p className="rd-cat">{r.cat}</p>
        <p className="rd-q">{r.q}</p>
        <form className="rd-try" onSubmit={e => { e.preventDefault(); check(); }}>
          <label className="sr-only" htmlFor="rd-guess">Your answer</label>
          <input id="rd-guess" type="text" autoComplete="off" placeholder="Type your answer" value={guess}
            onChange={e => { setGuess(e.target.value); if (verdict === 'wrong') setVerdict(''); }} disabled={verdict === 'right'} />
          <button type="submit" className="fun-btn rd-go" aria-label="Check answer" disabled={!guess.trim() || verdict === 'right'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
        </form>
        <p className={`rd-verdict ${verdict}`} aria-live="polite">
          {verdict === 'right' ? 'Correct. Nicely done.' : verdict === 'wrong' ? 'Not quite. Try again, or reveal the answer.' : ' '}
        </p>
        <p className={`rd-a${shown ? ' on' : ''}`} aria-live="polite">{shown ? r.a : ' '}</p>
      </div>
      <div className="fun-foot">
        <button type="button" className="fun-btn ghost" onClick={() => setShown(v => !v)}>{shown ? 'Hide answer' : 'Reveal answer'}</button>
        <button type="button" className="fun-btn" onClick={next}>Next riddle <svg className="fun-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
      </div>
    </section>
  );
}

export default function Fun() {
  return (
    <div className="fun">
      <h1 className="ct-head">Fun</h1>
      <p className="ct-lede">Take a break. Play a round of noughts and crosses, then have a go at a few easy riddles.</p>
      <div className="fun-grid">
        <Noughts />
        <Riddles />
      </div>
    </div>
  );
}
