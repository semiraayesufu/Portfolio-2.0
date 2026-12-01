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
  year?: string;
  hue: Hue;
};

export type WorkGroup = { id: string; title: string; kicker: string; tiles: Tile[] };

export const site = {
  name: 'Semira Yesufu',
  email: 'ysemiraefe@gmail.com',
  linkedin: 'https://www.linkedin.com/in/semirayesufu',
  medium: 'https://medium.com/@semirayesufu',
  github: 'https://github.com/semiraayesufu',
  instagram: 'https://www.instagram.com/semira.yesufu',
  resume: 'https://docs.google.com/document/d/1vtkdFNdGjAIQ-ZkoBs7pWNnW5DEOTHTKMo3Rb1MbFZQ/edit?usp=sharing',
};

/* The hero name swaps one word at a time, in this order, then loops from the first pair */
export const nameHome: [string, string] = ['Semira', 'Yesufu'];
export const nameLoop: [string, string][] = [
  ['Builder', 'Yesufu'],
  ['Builder', 'Strategist'],
  ['Semira', 'Strategist'],
  ['Designer', 'Strategist'],
  ['Designer', 'Yesufu'],
  ['Semira', 'Yesufu'],
];

/* Photos in the frame between the two words */
export const heroPhotos = ['/assets/slot-1.jpg', '/assets/slot-portrait.jpg'];

const CASE = 'https://semiraworks.framer.website/';

export const work: WorkGroup[] = [
  {
    id: 'product',
    title: 'Product',
    kicker: 'Design and applied AI',
    tiles: [
      { title: 'Peer-to-peer payments', org: 'Blue Fintech', role: 'First product hire', note: 'From idea to launch', big: '50k', href: '/projects/blue/', year: '2024', wide: true, hue: 'blue' },
      { title: 'Show Love', org: 'Selar', role: 'Product strategy', note: 'For African creators', href: '/projects/show-love/', year: '2024', hue: 'pink' },
      { title: 'Creator onboarding', org: 'Selar', role: 'Product design', note: 'A cleaner first run', href: '/projects/selar-onboarding/', year: '2024', hue: 'violet' },
      { title: 'Jesa AI', org: 'Jesa AI', role: 'Applied AI', note: 'Adaptive MBA learning', href: '/projects/jesa-ai/', year: '2025', hue: 'green' },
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

export type Shot = { src: string; alt: string; fit?: 'cover' | 'contain'; tone?: 'p4h' };
export type Build = { name: string; what: string; tag: string; body: string[]; href?: string; cta?: string; brand?: 'path4her'; logo?: string; stats?: { value: string; label: string }[]; shots?: Shot[]; stickers?: { src: string; pos: 'tr' | 'bl'; photosOnly?: boolean }[]; credit?: string };

export const builds: Build[] = [
  {
    name: 'Path4Her', what: 'Nonprofit for girls in tech', tag: 'Founder',
    body: ['A nonprofit that equips young women and girls with AI and tech literacy skills. It has reached [more than 2,000 women and girls] across five locations in Africa.'],
    href: 'https://path4her.framer.website', cta: 'Visit Path4Her', brand: 'path4her',
    shots: [
      { src: '/assets/builds/p4h-badge.webp', alt: 'Path4Her badge: The Female Tech Community', tone: 'p4h' },
      { src: '/assets/builds/p4h-group.webp', alt: 'The Path4Her team and students in matching No Code T-shirts', fit: 'cover' },
      { src: '/assets/builds/p4h-classroom.webp', alt: 'Students cheering with raised hands during a Path4Her school outreach', fit: 'cover' },
    ],
    stickers: [
      { src: '/assets/builds/sticker-p.webp', pos: 'bl', photosOnly: true },
    ],
    credit: 'Branding and stickers by Sweeney Okuma.',
  },
];

export const voices = [
  { quote: 'Semira jumped into a complex space with [curiosity, humility and a strong work ethic]. She reached out across the team to set up 1:1s and working sessions, and her research was [diligent and thorough]. In group discussions, she consistently brought [thoughtful questions and strong insights] that helped the team think in new ways. Colleagues across the company told me she [knocked it out of the park] and was a real pleasure to work with.', name: 'Bailey Evans', role: 'VP, New Products and Platforms, The New York Times' },
  { quote: 'Semira possesses the [innate ability to improve processes] and also ensures that she follows through on tasks to see that they are executed in an excellent manner. Her radiant personality and ability to interact seamlessly with her colleagues is worth emulating. [I would hire her ten times over] if I had the chance.', name: 'Tobenna Nwokike', role: 'Co-founder and CTO, Blue Fintech' },
  { quote: 'Semira is a [seasoned product expert] with years of experience shipping intuitive and innovative solutions. She brings a strong sense of professionalism, creativity and purpose into everything she does. Her work ethic is exceptional, and she [consistently delivers high-quality outcomes] with integrity and excellence.', name: 'Mercy Fred-Ekhose', role: 'COO, InfoStrategy Technology' },
  { quote: 'Semira is one of the [most determined and driven people] I’ve had the pleasure of working with. She is [smart, highly skilled and incredibly humble]. She will be a great addition to any team.', name: 'Teslim Alabi', role: 'Principal AI Product Designer, Dropbox' },
];

export const passions = [
  { topic: 'Applied AI', line: 'Making people, products and workforces ten times more effective' },
  { topic: 'Venture capital', line: 'Backing female founders who solve the everyday problems women face' },
  { topic: 'Health tech', line: 'Using technology to widen access to care and unlock medical breakthroughs' },
  { topic: 'Borderless payments', line: 'Infrastructure that lets anyone, anywhere, sell to the world' },
  { topic: 'Storytelling', line: 'The stories that move us, across film, books and music' },
];

/* Fellowships, listed in the personal index */
export const fellowships = [
  { name: 'John T. Chambers Innovation Fellow', by: 'Indiana University' },
  { name: 'Forté Fellow', by: 'Forté Foundation' },
  { name: 'MBA Media Fellow', by: 'The New York Times, The Guardian, POLITICO and The Atlantic' },
];

export const hobbies = ['Tinkering', 'Travelling', 'Watching movies', 'Writing', 'Yapping, because nothing beats a good conversation'];

export const screen = [
  { title: 'Marvel Cinematic Universe (MCU)' },
  { title: 'Breath of Life' },
  { title: 'Brooklyn Nine-Nine' },
  { title: 'Gossip Girl' },
  { title: 'Suits' },
  { title: 'I Said What I Said, the podcast' },
];

/* pieces I keep going back to; add more as you find them */
export const reads: { title: string; by: string; href?: string }[] = [
  { title: 'A New Shape for Work', by: 'Notion', href: 'https://www.notion.com/a-new-shape-for-work' },
  { title: 'Preparing for an Unknown Future Beats Predicting a Specific One', by: 'Richard Banfield', href: 'https://medium.com/@richardmbanfield/preparing-for-an-unknown-future-beats-predicting-a-specific-one-9e40cce0b8a9' },
  { title: 'Better Than a Master of One', by: 'Ire Aderinokun', href: 'https://medium.com/@ireade/better-than-a-master-of-one-e05078c3e698' },
  { title: 'How to Enter Side Doors', by: 'Maja, Velvet Noise', href: 'https://velvetnoise.substack.com/p/how-to-enter-side-doors' },
];

/* add photos to each place as /assets/places/<file>; empty places show soft placeholders */
/* alt text for each travel photo, keyed by file name */
export const placeAlts: Record<string, string> = {
  'znz-boats': 'Boats out on the turquoise sea off Zanzibar',
  'znz-starfish': 'Holding a red starfish above clear turquoise water in Zanzibar',
  'znz-spices': 'A colourful market stall in Zanzibar',
  'znz-terrace': 'Palm trees and a white terrace at golden hour in Zanzibar',
  'med-minarets': 'Worshippers crossing the courtyard towards a minaret in Medina',
  'med-airport-hall': 'The latticed white roof of the airport hall in Medina',
  'med-airport-night': 'Medina airport lit up in blue at night',
  'med-umbrellas': 'Giant shade umbrellas over the mosque courtyard in Medina',
  'la-hollywood': 'The Hollywood sign on the hills above Los Angeles',
  'la-pantages': 'The Pantages Theatre sign on Hollywood Boulevard at dusk',
  'la-pier': 'Santa Monica Pier at sunset, with the Ferris wheel in the distance',
  'la-santa-monica': 'Palm trees and a crossing at the entrance to Santa Monica Pier',
  'nyc-met': 'A sculpture gallery under a skylit vaulted ceiling at the Met in New York',
  'nyc-flowers': 'A flower stall packed with bright bouquets in New York',
  'nyc-library': 'People studying under arched windows in a New York library reading room',
  'nyc-taxis': 'Yellow taxis on a busy avenue lined with tall buildings in New York',
  'abj-pergola': 'A restaurant with a leafy, lantern-lit ceiling in Abuja',
  'abj-lounge': 'A lounge with rocking chairs and a wall of hanging plants in Abuja',
  'abj-neon': 'Neon bottle shapes glowing at night in Abuja',
  'abj-bar': 'A café with brick walls and white chairs in Abuja',
  'chi-marina': 'The twin towers of Marina City above the Chicago River',
  'chi-michigan': 'Skyscrapers and traffic lights in downtown Chicago',
  'chi-mural': 'Semira standing in front of a black and white Chicago mural',
  'chi-jordan': 'Looking down on the Michael Jordan statue inside the United Center in Chicago',
  'bjl-palm': 'A palm tree framing a white building across a lawn in Banjul',
  'bjl-statue': 'A carved wooden statue by a window at night in Banjul',
  'bjl-baskets': 'Woven baskets on a white wall in Banjul',
  'bjl-paradiso': 'The neon Paradiso sign lighting up a street at night in Banjul',
};

export const places: { city: string; country: string; photos: string[]; tall?: boolean }[] = [
  { city: 'Zanzibar', country: 'Tanzania', photos: ['/assets/places/znz-boats.webp|50% 62%', '/assets/places/znz-starfish.webp|50% 50%', '/assets/places/znz-spices.webp|50% 40%', '/assets/places/znz-terrace.webp|50% 70%'] },
  { city: 'Medina', country: 'Saudi Arabia', photos: ['/assets/places/med-minarets.webp|50% 62%', '/assets/places/med-airport-hall.webp|50% 40%', '/assets/places/med-airport-night.webp|60% 38%', '/assets/places/med-umbrellas.webp|50% 42%'] },
  { city: 'Los Angeles', country: 'USA', photos: ['/assets/places/la-hollywood.webp|50% 58%', '/assets/places/la-pantages.webp', '/assets/places/la-pier.webp|32% 55%', '/assets/places/la-santa-monica.webp|50% 34%'] },
  { city: 'New York', country: 'USA', photos: ['/assets/places/nyc-met.webp|50% 48%', '/assets/places/nyc-flowers.webp|50% 35%', '/assets/places/nyc-library.webp|50% 55%', '/assets/places/nyc-taxis.webp|50% 52%'] },
  { city: 'Abuja', country: 'Nigeria', photos: ['/assets/places/abj-pergola.webp|50% 45%', '/assets/places/abj-lounge.webp|50% 60%', '/assets/places/abj-neon.webp|50% 62%', '/assets/places/abj-bar.webp|50% 55%'] },
  { city: 'Chicago', country: 'USA', photos: ['/assets/places/chi-marina.webp|50% 32%', '/assets/places/chi-michigan.webp|50% 25%', '/assets/places/chi-mural.webp|35% 28%', '/assets/places/chi-jordan.webp|50% 50%'] },
  { city: 'Banjul', country: 'The Gambia', photos: ['/assets/places/bjl-palm.webp|50% 38%', '/assets/places/bjl-statue.webp|50% 32%', '/assets/places/bjl-baskets.webp|55% 45%', '/assets/places/bjl-paradiso.webp|50% 52%'] },
];

/* Writing channels and talks (from the speaking list on the old site, 2022 to 2025) */
export const articles = [
  { title: 'Teaching AI What Good Looks Like', mins: 8, year: '2026', href: 'https://semirayesufu.medium.com/teaching-ai-what-good-looks-like-d1beaa7a842e' },
  { title: 'Troubling the Universe', mins: 2, year: '2026', href: 'https://semirayesufu.medium.com/troubling-the-universe-702e54ee9b38' },
  { title: 'Building a Dollar Investment Portfolio as a Nigerian', mins: 4, year: '2025', href: 'https://semirayesufu.medium.com/building-a-dollar-investment-portfolio-as-a-nigerian-358949f942fd' },
  { title: 'My Path to Kelley MBA', mins: 12, year: '2025', href: 'https://semirayesufu.medium.com/my-path-to-kelley-mba-a-guide-for-non-traditional-applicants-0368e157f2e6' },
  { title: 'Crafting Compelling Case Studies Using Storytelling', mins: 4, year: '2024', href: 'https://semirayesufu.medium.com/storytelling-in-design-crafting-compelling-case-studies-0c6579ed8168' },
];

export type Talk = { year: string; title: string; host: string };

export const talks: Talk[] = [
  { year: '2026', title: 'Your Marketing Career in the AI Era', host: 'Guest lecture, Kelley School of Business' },
  { year: '2025', title: 'Resume and LinkedIn Optimization', host: 'Women TechMakers × Path4Her' },
  { year: '2025', title: 'Breaking Into the UI/UX Industry: Career Paths and Growth Strategies', host: 'Haut Institute' },
  { year: '2025', title: 'Personal Finance: Halal Edition', host: 'Beyond the Stereotypes' },
  { year: '2025', title: 'A Rewarding Career in UI/UX and Product Design', host: 'Women TechMakers × Owllup' },
  { year: '2024', title: 'The Role of Financial Independence in Helping Women Avoid or Leave Abusive Relationships', host: 'JUGA × TheBigSis' },
  { year: '2024', title: 'Financial Literacy for Women in Tech', host: 'Lilac Africa' },
  { year: '2024', title: 'Crafting a Standout Resume and Digital Presence', host: 'HerBrand' },
  { year: '2024', title: 'Remote Work and Digital Nomadism', host: 'Muslim Tech Expo 2.0' },
  { year: '2024', title: 'STEM Mentor Hangout', host: 'The Visiola Foundation' },
  { year: '2024', title: 'How to Effectively Transition into a Tech Career', host: 'Tech4Dev Women Techsters' },
  { year: '2024', title: 'How to Manage your Finance as a Creator', host: 'Zikoko × Selar × PiggyVest' },
  { year: '2024', title: 'Key Takeaways from Figma Config 2024', host: 'The Designer’s Convo' },
  { year: '2024', title: 'Opportunities in Product Design: Landing your First Job', host: 'ChigiSoft Academy' },
  { year: '2024', title: 'Balancing Creativity and Practicality in Design', host: 'GDSC, UniAbuja' },
  { year: '2024', title: 'Crafting Compelling Case Studies as Designers', host: 'Design Chics' },
  { year: '2023', title: 'Her Tech Story: Celebrating Women’s Achievements', host: 'Women TechMakers, Abuja' },
  { year: '2023', title: 'Leveraging Productivity and Documentation for Career Growth', host: 'Friends of Figma, Africa' },
  { year: '2023', title: 'The Future of UI/UX Design: Trends and Predictions', host: 'Jupita Academy' },
  { year: '2023', title: 'Doubt to Success: Finding your Design Superpower', host: 'Women TechMakers, Abuja' },
  { year: '2023', title: 'UI Design Principles 101', host: 'Friends of Figma, Abuja' },
  { year: '2023', title: 'Upscaling your Career as a Designer', host: 'MusCreatives' },
  { year: '2023', title: 'The Power of Digital Transformation in Gender, Advocacy and Policy', host: 'Ignite Conference by Tasck' },
  { year: '2023', title: 'LinkedIn Optimisation Workshop', host: 'MusCreatives' },
  { year: '2023', title: 'How Product Designers Can Earn Extra Money Selling Digital Products', host: 'Selar' },
  { year: '2023', title: 'Are Non-Coding Roles a Temporary Trend in Tech?', host: 'Path4Her' },
  { year: '2023', title: 'Design Mentorship Workshop', host: 'MentorH3R' },
  { year: '2023', title: 'How I Built my Career in Product Design', host: 'NorthernBox, Kenya' },
  { year: '2022', title: 'Highlighting the Non-Coding Opportunities in Tech', host: 'Women TechMakers, Abuja' },
  { year: '2022', title: 'Women in Tech: Career Challenges, Growth and the Future', host: 'Muslims in Tech' },
  { year: '2022', title: 'Career Story: Setting your Career Goals in 2023', host: 'Prembly Community' },
  { year: '2022', title: 'Getting Started in UX Design', host: 'Digital Summit 2022' },
  { year: '2022', title: 'Standing Out as an Entry-Level Designer', host: 'Haut Institute of Technology' },
  { year: '2022', title: 'The Amazing Solution for your Career Growth', host: 'Open Source Community Africa, Abuja' },
];

/* The pinned Portfolio index: scrolling (or hovering) lights each role in turn */
export const experience: { org: string; role: string; line: string; hue: Hue; href: string }[] = [
  { org: 'The New York Times', role: 'AI Strategist', line: 'A context layer of institutional knowledge for the news app team', hue: 'blue', href: '#strategy' },
  { org: 'Elevate Ventures', role: 'Venture Fellow', line: 'Commercial due diligence on an early-stage start-up', hue: 'violet', href: '#venture' },
  { org: 'Heritage Group', role: 'Strategy consulting', line: 'Due diligence for high-growth hardtech companies', hue: 'green', href: '#venture' },
  { org: 'IU Innovates', role: 'Innovation Fellow', line: 'Student founders, from idea to fundable MVP in a month', hue: 'sun', href: '#venture' },
  { org: 'Cook Medical', role: 'MBA consulting', line: 'Partnership, licensing and acquisition options for interventional MRI in China', hue: 'pink', href: '#strategy' },
  { org: 'Path4Her', role: 'Founder', line: 'Technology and AI literacy for more than 2,000 women in Nigeria', hue: 'violet', href: '#builds' },
  { org: 'Selar', role: 'Product designer', line: 'Experiences for 240,000 African creators', hue: 'pink', href: '#product' },
  { org: 'Blue Fintech', role: 'First product hire', line: 'Peer-to-peer payments, from an idea to 50,000 users', hue: 'blue', href: '#product' },
];

/* Organisations for the "Worked with" strip */
/* `brand` is the logo's own colour, shown on hover. `hover` swaps in a full-colour file instead. */
export const workedWith: { name: string; src: string; mask: boolean; h: number; ar: number; brand?: string; brandLight?: string; hover?: string; hoverLight?: string }[] = [
  { name: 'The New York Times', src: '/assets/logos/nyt.svg', mask: true, h: 20, ar: 7.4 },
  { name: 'Cook Medical', src: '/assets/logos/cook.svg', mask: false, h: 30, ar: 1.52, hover: '/assets/logos/cook-color.svg' },
  { name: 'The Heritage Group', src: '/assets/logos/heritage.png', mask: true, h: 36, ar: 1.47, brand: '#F1C34A' },
  { name: 'Elevate Ventures', src: '/assets/logos/elevate.svg', mask: true, h: 30, ar: 2.57, hover: '/assets/logos/elevate.svg', hoverLight: '/assets/logos/elevate-dark.svg' },
  { name: 'Selar', src: '/assets/logos/selar.png', mask: true, h: 28, ar: 1.94, brand: '#8E43AD', brandLight: '#5A0B4D' },
];

/* Project cards. `image` takes a screenshot path in /public when one is ready. */
export type Area = 'Applied AI' | 'Products' | 'Strategy';
export type Project = { org: string; title: string; area: Area; kind: string; hue: Hue; href?: string; image?: string; big?: string; year?: string; ar?: string; locked?: boolean; bg?: string; bleed?: boolean; mesh?: boolean };
/* Cards without an href have no case study page yet. `locked` marks work under NDA. */
export const projects: Project[] = [
  { org: 'The New York Times', title: 'Structuring institutional knowledge for AI-enabled workflows', area: 'Applied AI', kind: 'Context engineering', hue: 'blue', href: '/projects/nyt/', year: '2026', image: '/assets/projects/nyt.webp', ar: '1 / 1', bg: '#2B2B2E,#6B6B72,#141416' },
  { org: 'Jesa AI', title: 'Turning dense MBA coursework into personalised, adaptive learning', area: 'Applied AI', kind: 'AI product management', hue: 'blue', href: '/projects/jesa-ai/', year: '2025', ar: '9 / 10', bg: '#120F2E,#5B4BDB,#3FB8E8' },
  { org: 'Blue Fintech', title: 'Fostering financial convenience for individuals and businesses', area: 'Products', kind: 'Product management', hue: 'violet', href: '/projects/blue/', year: '2024', image: '/assets/projects/blue.webp', ar: '1400 / 1277', bg: '#3D5BD9,#8FA4FF,#E6E9FF' },
  { org: 'The Heritage Group', title: 'Patent due diligence and business case for a smart-polymer asphalt technology', area: 'Strategy', kind: 'Commercialisation', hue: 'sun', href: '/projects/heritage/', year: '2026', image: '/assets/projects/heritage.webp', ar: '16 / 10', bleed: true },
  { org: 'Elevate Ventures', title: 'Stress-testing a medtech investment thesis for a venture committee', area: 'Strategy', kind: 'Due diligence', hue: 'pink', href: '/projects/elevate/', year: '2026', image: '/assets/projects/elevate.webp', ar: '16 / 10', bleed: true },
  { org: 'Selar Onboarding', title: 'Reimagining an erroneous onboarding experience', area: 'Products', kind: 'Product design', hue: 'pink', href: '/projects/selar-onboarding/', year: '2024', image: '/assets/projects/selar.webp', ar: '1400 / 1058', bg: '#5A0B4D,#8E43AD,#F0C4E4' },
  { org: 'Show Love', title: 'Providing African creators an easy way to receive support', area: 'Products', kind: 'Product strategy', hue: 'green', href: '/projects/show-love/', year: '2024', image: '/assets/projects/showlove.webp', ar: '1400 / 1050', bg: '#B04A74,#F4C2A8,#E88AA6' },
  { org: 'Cogenthubcx.ai', title: 'Designing an AI sales intelligence tool for health insurance', area: 'Applied AI', kind: 'AI product management', hue: 'violet', href: '/projects/cogenthub/', year: '2026', ar: '4 / 5', bg: '#06072E,#2B36D9,#7A5CFF', mesh: true },
  { org: 'DigiLink', title: 'Transforming public service delivery through design', area: 'Strategy', kind: 'Digital transformation', hue: 'sun', href: '/projects/digilink/', year: '2023', image: '/assets/projects/digilink.webp', ar: '1400 / 864', bg: '#C98F00,#E9D38A,#4D7A5A' },
];

/* Resources: free tools, templates and Path4Her. Shown in full on /resources and as a preview on the home page. */
const SKILLS = 'https://github.com/semiraayesufu/AI-Workflows/tree/main';
export type Resource = { name: string; type: string; body: string; href: string; cta: string; price?: string };
export const resourceGroups: { id: string; title: string; kicker: string; blurb: string; items: Resource[] }[] = [
  {
    id: 'path4her', kicker: 'Community', title: 'Path4Her',
    blurb: 'The nonprofit I founded to equip young women and girls with AI and tech literacy skills. It has reached more than 2,000 women and girls across five locations in Africa.',
    items: [
      { name: 'Path4HerHQ newsletter', type: 'Substack', body: 'Programme updates, spotlights on female founders and resources for women building product and tech careers, straight to your inbox.', href: 'https://path4herhq.substack.com/', cta: 'Subscribe', price: 'Free' },
      { name: 'Path4Her', type: 'Nonprofit', body: 'Workshops, mentoring and school outreach that help young women and girls take their first steps into tech.', href: 'https://path4her.framer.website', cta: 'Visit Path4Her' },
    ],
  },
  {
    id: 'workflows', kicker: 'Claude skills', title: 'AI-enabled workflows',
    blurb: 'Workflows I built for my own work and packaged for anyone to use. Add a skill to Claude, fill in its settings and it adapts to you.',
    items: [
      { name: 'Deck builder', type: 'Claude skill', body: 'Builds decks on the Minto Pyramid Principle. The answer comes first, action titles carry the argument on their own and every number has a source.', href: `${SKILLS}/deck`, cta: 'Get the skill', price: 'Free' },
      { name: 'Editorial design', type: 'Claude skill', body: 'Gives pages, posters and slides a magazine feel, with type-led layouts, one accent colour and small editorial details in place of the default AI look.', href: `${SKILLS}/editorial-design`, cta: 'Get the skill', price: 'Free' },
      { name: 'Scroll storytelling', type: 'Claude skill', body: 'Turns a growth or data story into a scroll animation for your website. It picks the right visual for your numbers and exports a GIF for your deck.', href: `${SKILLS}/scroll-story`, cta: 'Get the skill', price: 'Free' },
      { name: 'Weekly report', type: 'Claude skill', body: 'Turns a week of updates and metrics into an executive-level summary for key stakeholders. It covers what moved, why it matters and what needs a decision.', href: `${SKILLS}/weekly-report`, cta: 'Get the skill', price: 'Free' },
      { name: 'File cleanup', type: 'Claude skill', body: 'Organises Notion, Google Drive and computer folders in one pass, with clear names, the right folders, duplicates flagged and admin documents backed up.', href: `${SKILLS}/cleanup`, cta: 'Get the skill', price: 'Free' },
    ],
  },
  {
    id: 'templates', kicker: 'Templates', title: 'Notion templates',
    blurb: 'The planners and trackers I built for exams, travel and recruiting, ready to duplicate and make your own.',
    items: [
      { name: 'GRE weekly planner', type: 'Notion template', body: 'A week-by-week study plan that balances quant, verbal and practice tests around a full schedule.', href: 'https://selar.com/m/semirayesufu', cta: 'Get the template' },
      { name: 'Umrah travel list', type: 'Google Docs checklist', body: 'Everything a woman needs to prepare and pack for Umrah, from travel documents to what to wear.', href: 'https://selar.com/umrahtravelist-docs', cta: 'Get the list', price: 'Free' },
      { name: 'Coffee chat tracker', type: 'Notion template', body: 'Track who you met, what you learned and when to follow up, turning conversations into referrals.', href: 'https://selar.com/jobsearch', cta: 'Get the template' },
      { name: 'Job search tracker', type: 'Notion template', body: 'Every application, stage and deadline in one view, with notes for each interview.', href: 'https://selar.com/jobsearch', cta: 'Get the template' },
    ],
  },
  {
    id: 'playbook', kicker: 'Toolkit', title: 'The MBA Playbook',
    blurb: 'My business school toolkit in one place. It holds 75 tools across eight playbooks, from market sizing to negotiation, each with clear steps, a worked example and a glossary.',
    items: [
      { name: 'The MBA Playbook', type: 'Website', body: '75 business tools across eight playbooks, from market sizing to negotiation, each with clear steps, a worked example and a glossary.', href: 'https://semiraayesufu.github.io/playbook/', cta: 'Open the playbook', price: 'Free' },
    ],
  },
];

/* About: speaking topics and a short list of standout talks (Marketing in the AI era first) */
/* Home: Beyond the 9 to 5, one tile for each kind of resource */
export const beyond = [
  { id: 'path4her', name: 'Path4Her', line: 'The nonprofit I founded. It has reached more than 2,000 women and girls in tech across Africa.', image: '/assets/builds/p4h-group.webp' },
  { id: 'writing', name: 'Writing', line: 'Insights on AI, money and careers for more than 7,000 followers on LinkedIn and Medium.', cover: 'writing' },
  { id: 'workflows', name: 'AI-enabled workflows', line: 'Five Claude skills that turn hours of repeat work into one request.', cover: 'workflows' },
  { id: 'templates', name: 'Templates and The MBA Playbook', line: 'The Notion templates and business school toolkit I use, free to make your own.', image: '/assets/builds/mba-playbook.webp', fit: 'contain' },
];
export const pressKit = 'https://drive.google.com/drive/folders/1QfGub7SRknIdxdRsUIGR8Ppr9RnTDRyj';
export const featuredTalks = [
  'Your Marketing Career in the AI Era',
  'How to Manage your Finance as a Creator',
  'Financial Literacy for Women in Tech',
  'The Power of Digital Transformation in Gender, Advocacy and Policy',
  'Remote Work and Digital Nomadism',
];
