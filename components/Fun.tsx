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
      <div className="ttt" role="group" aria-label="Noughts and crosses board">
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
  { cat: 'Movies', q: 'A girl follows a white rabbit down a hole into a world of mad tea parties.', a: 'Alice in Wonderland', k: ['alice'] },
  { cat: 'Movies', q: 'A boy wizard with a lightning-shaped scar goes to a school called Hogwarts.', a: 'Harry Potter', k: ['harry potter', 'potter'] },
  { cat: 'Movies', q: 'A clownfish dad crosses the ocean to find his son.', a: 'Finding Nemo', k: ['nemo'] },
  { cat: 'Movies', q: 'A billionaire builds an iron suit in a cave and becomes a hero.', a: 'Iron Man', k: ['iron man', 'ironman', 'tony stark'] },
  { cat: 'Movies', q: 'A friendly green ogre lives in a swamp and rescues a princess.', a: 'Shrek', k: ['shrek'] },
  { cat: 'Movies', q: 'Toys come to life when their owner leaves the room.', a: 'Toy Story', k: ['toy story'] },
  { cat: 'Movies', q: 'A snowman who loves warm hugs sings about summer.', a: 'Olaf, from Frozen', k: ['olaf', 'frozen'] },
  { cat: 'Movies', q: 'A Wakandan princess and genius builds all her brother’s gadgets.', a: 'Shuri, from Black Panther', k: ['shuri'] },
  { cat: 'Movies', q: 'A young girl from Motunui sails across the ocean with a demigod.', a: 'Moana', k: ['moana'] },
  { cat: 'Movies', q: 'A rat in Paris secretly becomes a top chef.', a: 'Ratatouille', k: ['ratatouille', 'remy'] },
  { cat: 'Movies', q: 'In this film, the Avengers travel back in time to undo the snap.', a: 'Avengers: Endgame', k: ['endgame'] },
  { cat: 'Movies', q: 'A teenager bitten by a spider swings through New York.', a: 'Spider-Man', k: ['spider'] },
  { cat: 'Movies', q: 'A girl from South Los Angeles competes in the national spelling bee.', a: 'Akeelah and the Bee', k: ['akeelah'] },
  { cat: 'Movies', q: 'Detectives of the 99th precinct in Brooklyn solve cases and pull pranks.', a: 'Brooklyn Nine-Nine', k: ['brooklyn', 'nine nine', '99'] },
  { cat: 'Movies', q: 'A lawyer without a law degree works at a top Manhattan firm.', a: 'Suits', k: ['suits'] },
  { cat: 'Movies', q: '“XOXO” is how this anonymous blogger signs off every post about the Upper East Side.', a: 'Gossip Girl', k: ['gossip girl'] },
  { cat: 'Movies', q: 'Ancient Greek hero Odysseus spends ten years trying to get home.', a: 'The Odyssey', k: ['odyssey'] },
  { cat: 'Movies', q: 'A lion, a scarecrow and a tin man walk a yellow brick road with Dorothy.', a: 'The Wizard of Oz', k: ['wizard of oz', 'oz'] },
  { cat: 'Comedy', q: 'Why did the computer go to the doctor?', a: 'It had a virus', k: ['virus'] },
  { cat: 'Comedy', q: 'What do you call cheese that isn’t yours?', a: 'Nacho cheese', k: ['nacho'] },
  { cat: 'Comedy', q: 'Why can’t a bicycle stand up by itself?', a: 'It’s two tired', k: ['two tired', 'too tired', 'tired'] },
  { cat: 'Comedy', q: 'What do you call a sleeping dinosaur?', a: 'A dino-snore', k: ['snore'] },
  { cat: 'Comedy', q: 'Why did the cookie go to the doctor?', a: 'It felt crummy', k: ['crummy', 'crumb'] },
  { cat: 'Comedy', q: 'What did the ocean say to the beach?', a: 'Nothing, it just waved', k: ['wave'] },
  { cat: 'Comedy', q: 'Why are ghosts bad liars?', a: 'You can see right through them', k: ['see through', 'see right through', 'through'] },
  { cat: 'Comedy', q: 'What do you call a fish with no eyes?', a: 'A fsh', k: ['fsh'] },
  { cat: 'Comedy', q: 'Why did the student eat his homework?', a: 'The teacher said it was a piece of cake', k: ['piece of cake', 'cake'] },
  { cat: 'Comedy', q: 'What has four wheels and flies?', a: 'A rubbish truck', k: ['rubbish', 'garbage', 'trash', 'bin'] },
  { cat: 'Comedy', q: 'Why do bees have sticky hair?', a: 'They use honeycombs', k: ['honeycomb', 'comb'] },
  { cat: 'Comedy', q: 'What do you call a pig that does karate?', a: 'A pork chop', k: ['pork chop', 'porkchop'] },
  { cat: 'Comedy', q: 'Why did the golfer bring two pairs of trousers?', a: 'In case he got a hole in one', k: ['hole in one'] },
  { cat: 'Comedy', q: 'What do you call a dog that does magic?', a: 'A Labracadabrador', k: ['labracadabrador', 'labra'] },
  { cat: 'Comedy', q: 'Why was the broom late?', a: 'It over-swept', k: ['overswept', 'over swept', 'swept'] },
  { cat: 'General knowledge', q: 'What is the capital of Nigeria?', a: 'Abuja', k: ['abuja'] },
  { cat: 'General knowledge', q: 'How many continents are there?', a: 'Seven', k: ['seven', '7'] },
  { cat: 'General knowledge', q: 'What is the closest star to Earth?', a: 'The Sun', k: ['sun'] },
  { cat: 'General knowledge', q: 'What gas do plants breathe in?', a: 'Carbon dioxide', k: ['carbon dioxide', 'co2'] },
  { cat: 'General knowledge', q: 'What is the longest river in Africa?', a: 'The Nile', k: ['nile'] },
  { cat: 'General knowledge', q: 'How many days are in a leap year?', a: '366', k: ['366'] },
  { cat: 'General knowledge', q: 'What is the largest planet in our solar system?', a: 'Jupiter', k: ['jupiter'] },
  { cat: 'General knowledge', q: 'Which animal is known as the king of the jungle?', a: 'The lion', k: ['lion'] },
  { cat: 'General knowledge', q: 'How many legs does a spider have?', a: 'Eight', k: ['eight', '8'] },
  { cat: 'General knowledge', q: 'What colour do you get when you mix blue and yellow?', a: 'Green', k: ['green'] },
  { cat: 'General knowledge', q: 'What is the hardest natural substance on Earth?', a: 'Diamond', k: ['diamond'] },
  { cat: 'General knowledge', q: 'Which planet is known as the Red Planet?', a: 'Mars', k: ['mars'] },
  { cat: 'General knowledge', q: 'What do bees make?', a: 'Honey', k: ['honey'] },
  { cat: 'General knowledge', q: 'What is frozen water called?', a: 'Ice', k: ['ice'] },
  { cat: 'General knowledge', q: 'Which country is home to the pyramids of Giza?', a: 'Egypt', k: ['egypt'] },
  { cat: 'General knowledge', q: 'What is the tallest animal in the world?', a: 'The giraffe', k: ['giraffe'] },
  { cat: 'General knowledge', q: 'How many sides does a hexagon have?', a: 'Six', k: ['six', '6'] },
  { cat: 'General knowledge', q: 'What is the currency of Nigeria?', a: 'The naira', k: ['naira'] },
  { cat: 'Wordplay', q: 'What can travel around the world while staying in a corner?', a: 'A stamp', k: ['stamp'] },
  { cat: 'Wordplay', q: 'What has many teeth but can’t bite?', a: 'A comb', k: ['comb'] },
  { cat: 'Wordplay', q: 'What has one eye but can’t see?', a: 'A needle', k: ['needle'] },
  { cat: 'Wordplay', q: 'What goes up but never comes down?', a: 'Your age', k: ['age'] },
  { cat: 'Wordplay', q: 'The more you take, the more you leave behind. What are they?', a: 'Footsteps', k: ['footstep', 'steps'] },
  { cat: 'Wordplay', q: 'What belongs to you, but other people use it more than you do?', a: 'Your name', k: ['name'] },
  { cat: 'Wordplay', q: 'What has a head and a tail but no body?', a: 'A coin', k: ['coin'] },
  { cat: 'Wordplay', q: 'What runs but never walks, and has a bed but never sleeps?', a: 'A river', k: ['river'] },
  { cat: 'Wordplay', q: 'What can you catch but not throw?', a: 'A cold', k: ['cold'] },
  { cat: 'Wordplay', q: 'What has words but never speaks?', a: 'A book', k: ['book'] },
  { cat: 'Wordplay', q: 'What gets bigger the more you take away from it?', a: 'A hole', k: ['hole'] },
  { cat: 'Wordplay', q: 'What has legs but doesn’t walk?', a: 'A table', k: ['table', 'chair'] },
  { cat: 'Wordplay', q: 'What can fill a room but takes up no space?', a: 'Light', k: ['light'] },
  { cat: 'Wordplay', q: 'What is full of holes but still holds water?', a: 'A sponge', k: ['sponge'] },
  { cat: 'Wordplay', q: 'What building has the most stories?', a: 'A library', k: ['library'] },
  { cat: 'Wordplay', q: 'What has a thumb and four fingers but isn’t alive?', a: 'A glove', k: ['glove'] },
  { cat: 'Wordplay', q: 'What can you break without touching it?', a: 'A promise', k: ['promise', 'silence'] },
  { cat: 'Wordplay', q: 'I speak without a mouth and hear without ears. What am I?', a: 'An echo', k: ['echo'] },
  { cat: 'Food', q: 'I’m a Nigerian street favourite made from ground beans and fried until golden.', a: 'Akara', k: ['akara', 'kosai', 'bean cake'] },
  { cat: 'Food', q: 'Which yellow fruit do you peel before eating and can make you slip?', a: 'A banana', k: ['banana'] },
  { cat: 'Food', q: 'What do you call the Nigerian spicy grilled meat sold at night by the roadside?', a: 'Suya', k: ['suya'] },
  { cat: 'Food', q: 'Which fruit keeps the doctor away if you eat one a day?', a: 'An apple', k: ['apple'] },
  { cat: 'Food', q: 'What is made from cocoa beans and loved on Valentine’s Day?', a: 'Chocolate', k: ['chocolate'] },
  { cat: 'Food', q: 'Which vegetable makes you cry when you cut it?', a: 'An onion', k: ['onion'] },
  { cat: 'Food', q: 'What is green on the outside, red on the inside and full of black seeds?', a: 'A watermelon', k: ['watermelon'] },
  { cat: 'Food', q: 'Which Italian dish is a flat, round base topped with tomato and cheese?', a: 'Pizza', k: ['pizza'] },
  { cat: 'Food', q: 'What is the Japanese dish of vinegared rice often served with raw fish?', a: 'Sushi', k: ['sushi'] },
  { cat: 'Food', q: 'Which drink is made from steeped leaves and loved in Britain?', a: 'Tea', k: ['tea'] },
  { cat: 'Food', q: 'What do you call fried plantain in Nigeria?', a: 'Dodo', k: ['dodo'] },
  { cat: 'Food', q: 'Which nut grows underground and makes a popular butter?', a: 'A peanut', k: ['peanut', 'groundnut'] },
  { cat: 'Food', q: 'What has an eye but cannot see, and grows underground?', a: 'A potato', k: ['potato'] },
  { cat: 'Food', q: 'Which small red fruit is often on top of a cake or an ice cream sundae?', a: 'A cherry', k: ['cherry', 'cherries'] },
];
const CATS = ['All', 'Movies', 'Comedy', 'General knowledge', 'Wordplay', 'Food', 'Geography', 'Animals', 'Numbers'];

function Riddles() {
  const [cat, setCat] = useState('All');
  /* the built-in deck renders first; the full set of 1,000+ loads after mount */
  const [deck, setDeck] = useState<Riddle[]>(RIDDLES);
  useEffect(() => {
    let live = true;
    fetch('/riddles.json').then(r => r.ok ? r.json() : []).then((more: Riddle[]) => { if (live && Array.isArray(more) && more.length) setDeck([...RIDDLES, ...more]); }).catch(() => {});
    return () => { live = false; };
  }, []);
  const [order, setOrder] = useState<number[]>(() => RIDDLES.map((_, i) => i));
  const [at, setAt] = useState(0);
  const [shown, setShown] = useState(false);
  const [guess, setGuess] = useState('');
  const [verdict, setVerdict] = useState<'' | 'right' | 'wrong'>('');

  /* shuffle after mount so the first render matches the static page */
  useEffect(() => {
    const pool = deck.map((r, i) => i).filter(i => cat === 'All' || deck[i].cat === cat);
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    setOrder(pool); setAt(0); setShown(false); setGuess(''); setVerdict('');
  }, [cat, deck]);

  const r = deck[order[at] ?? 0] ?? RIDDLES[0];
  const next = () => {
    /* at the end of the deck, shuffle again so the riddles never run out */
    if (at + 1 >= order.length) {
      const pool = [...order];
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      if (pool.length > 1 && pool[0] === order[at]) [pool[0], pool[1]] = [pool[1], pool[0]];
      setOrder(pool); setAt(0);
    } else setAt(v => v + 1);
    setShown(false); setGuess(''); setVerdict('');
  };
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
      <p className="ct-lede">Take a break. Play a round of noughts and crosses, then have a go at more than 1,000 easy riddles.</p>
      <div className="fun-grid">
        <Noughts />
        <Riddles />
      </div>
    </div>
  );
}
