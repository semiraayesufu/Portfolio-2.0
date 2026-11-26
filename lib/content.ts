/* All site copy lives here. Edit this file to change words; the pages read from it. */

export type Hue = 'blue' | 'pink' | 'violet' | 'green' | 'sun';

export type Tile = {
  title: string;
  org: string;
  role: string;
  note?: string;
  big?: string;
  href?: string;
  wide?: boolean;
  hue: Hue;
};

export type WorkGroup = { id: string; title: string; kicker: string; tiles: Tile[] };

export const site = {
  name: 'Semira Yesufu',
  email: 'ysemiraefe@gmail.com',
  linkedin: 'https://www.linkedin.com/in/semirayesufu',
  medium: 'https://medium.com/@semirayesufu',
  resume: 'https://docs.google.com/document/d/1vtkdFNdGjAIQ-ZkoBs7pWNnW5DEOTHTKMo3Rb1MbFZQ/edit?usp=sharing',
  mantra: 'A moving woman will always meet her luck.',
};

/* The hero name swaps one word at a time, in this order, then loops from the first pair */
export const nameHome: [string, string] = ['Semira', 'Yesufu'];
export const nameLoop: [string, string][] = [
  ['Builder', 'Yesufu'],
  ['Builder', 'Strategist'],
  ['Designer', 'Strategist'],
  ['Designer', 'Yesufu'],
];

/* Photos in the frame between the two words */
export const heroPhotos = ['/assets/slot-1.jpg', '/assets/slot-2.jpg', '/assets/slot-tag.jpg'];

const CASE = 'https://semiraworks.framer.website/';

export const work: WorkGroup[] = [
  {
    id: 'product',
    title: 'Product',
    kicker: 'Design and applied AI',
    tiles: [
      { title: 'Peer-to-peer payments', org: 'Blue Fintech', role: 'First product hire', note: 'From idea to launch', big: '50k', href: CASE + 'Blue', wide: true, hue: 'blue' },
      { title: 'Show Love', org: 'Selar', role: 'Product design', note: 'For African creators', href: CASE + 'ShowLove', hue: 'pink' },
      { title: 'Creator onboarding', org: 'Selar', role: 'Product design', note: 'A cleaner first run', href: CASE + 'Selar-onboarding', hue: 'violet' },
      { title: 'Jesa AI', org: 'Jesa AI', role: 'Applied AI', note: 'Adaptive MBA learning', href: CASE + 'jesa-ai', hue: 'green' },
      { title: 'Cogenthub', org: 'cogenthubcx.ai', role: 'Applied AI', note: 'Customer experience', hue: 'sun' },
    ],
  },
  {
    id: 'strategy',
    title: 'Strategy',
    kicker: 'Market entry, corporate development and AI transformation',
    tiles: [
      { title: 'A context layer for the news app', org: 'The New York Times', role: 'AI Strategist', note: 'Summer 2026', wide: true, hue: 'blue' },
      { title: 'Interventional MRI in China', org: 'Cook Medical', role: 'Corporate development', note: 'Partner, license or buy?', hue: 'pink' },
      { title: 'Market entry', org: 'Nexpring Health', role: 'Case competition', note: '2nd place', hue: 'violet' },
      { title: 'Digital transformation', org: 'NEPZA', role: 'Public sector', hue: 'green' },
      { title: 'Digital transformation', org: 'ACIOE', role: 'Programme', hue: 'sun' },
    ],
  },
  {
    id: 'venture',
    title: 'Venture and due diligence',
    kicker: 'Early-stage companies',
    tiles: [
      { title: 'Commercial due diligence', org: 'Elevate Ventures', role: 'Venture Fellow', note: 'Early-stage start-up', wide: true, hue: 'blue' },
      { title: 'Hardtech due diligence', org: 'Heritage Group Ventures', role: 'Strategy consulting', note: 'High-growth companies', hue: 'pink' },
      { title: 'From idea to fundable MVP', org: 'IU Innovates', role: 'Innovation Fellow', note: 'One-month sprint', hue: 'violet' },
    ],
  },
];

export type Build = { type: string; title: string; body: string; href?: string; cta?: string; feature?: boolean };

export const builds: Build[] = [
  { type: 'Nonprofit', title: 'Path4Her', body: 'A technology and AI literacy nonprofit I founded in 2022. It has empowered more than 2,000 women across five locations in Nigeria. I now serve on its board as an advisor.', href: 'https://path4her.framer.website', cta: 'Visit Path4Her', feature: true },
  { type: 'Toolkit', title: 'The MBA Playbook', body: 'My business school notes, rewritten as tools anyone can use for real business decisions.', href: 'https://semiraayesufu.github.io/playbook/', cta: 'Open the playbook' },
  { type: 'Book', title: 'Getting Started with Product Design', body: 'A starting point for people moving into product design.' },
  { type: 'Toolkit', title: 'Product Design Job Bundle', body: 'Templates for designers preparing for their job search.' },
  { type: 'Toolkit', title: 'Umrah Packing List', body: 'A checklist I made for my own Umrah and now share with others.' },
  { type: 'Keepsake', title: 'Medium Reflections', body: 'Essays on AI, careers, money and growth, written as I go.', href: 'https://medium.com/@semirayesufu', cta: 'Read on Medium' },
  { type: 'Keepsake', title: 'VSCO Photos and Presets', body: 'Photos from my travels and the presets I edit them with.' },
];

export const voices = [
  { quote: 'Semira is one of the most determined and driven designers I’ve had the pleasure of working with. She is smart, highly skilled and incredibly humble.', name: 'Teslim Alabi', role: 'Principal AI Product Designer, Dropbox' },
  { quote: 'She possesses the innate ability to improve processes and also ensures that she follows through on tasks… I would hire her ten times over if I had the chance.', name: 'Tobenna Nwokike', role: 'CTO, iRecharge' },
  { quote: 'Semira is a seasoned product expert with years of experience shipping intuitive and innovative solutions.', name: 'Mercy Fred-Ekhose', role: 'COO, InfoStrategy Technology' },
];

export const passions = [
  'Technology access for women in emerging markets',
  'More venture capital for female founders and the problems women face every day',
  'Democratising access to AI. Who gets it, who is left out, and how to close that gap',
  'Applied AI that makes people, products and workforces ten times more effective, with richer outputs',
  'Healthcare reimagined with AI',
  'The future of marketing and media in the AI era',
  'Mobile money and financial inclusion in emerging markets',
  'The creator economy',
];

export const personalIndex = [
  { k: 'Hobbies', v: 'Watching films, writing and documenting my journey, travelling' },
  { k: 'Things I stan', v: 'Feminism, cats, candles, a good pumpkin chai, hotpot and sushi' },
  { k: 'Tools I love', v: 'Notion, Claude, Medium, Substack, Loom, Scribe and Otter.ai' },
  { k: 'Honours', v: '1st place, Elevate Ventures Competition. 1st place, Kelley AI PM Hackathon. 2nd place, Nexpring Health Case Competition. Top finalist, USC × Google Agentic AI Competition.' },
  { k: 'Writing', v: 'Essays on AI, careers and money on Medium and LinkedIn, plus product design articles in UX Collective' },
];
