/* Case studies, ported from semiraworks.framer.website.
   Structure follows rachelchen.tech: hero image, title, meta row, then sections that each
   carry a small label, a statement heading and the story. Images load from Framer's CDN. */

/* Files are named after their Framer originals and live in /public/assets/cases/<slug>/.
   Stills are WebP. GIFs became short looping MP4s with a WebP poster. */
const img = (f: string) => '@' + f;

export type Block =
  | { t: 'p'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'list'; items: string[] }
  | { t: 'points'; items: { title: string; body: string }[] }
  | { t: 'img'; src: string; caption?: string; alt?: string; tall?: boolean }
  | { t: 'video'; src: string; poster?: string; caption?: string; autoplay?: boolean }
  | { t: 'loop'; src: string; poster: string; caption?: string; alt?: string }
  | { t: 'stats'; items: { value: string; label: string }[]; tone?: 'blue' | 'pink' | 'violet' | 'green' | 'sun' }
  | { t: 'chapter'; c: import('@/components/ChapterStory').Chapter }
  | { t: 'phases'; items: { name: string; when: string; goal: string; owner: string; exit: string }[] }
  | { t: 'matrix'; cols: string[]; rows: { name: string; scores: number[]; verdict: string; pick?: boolean }[]; foot?: string }
  | { t: 'sizes'; items: { tier: string; value: string; label: string; note: string; share: number }[]; foot?: string }
  | { t: 'ramp'; title: string; years: string[]; stages: string[]; series: { name: string; tone: 'blue' | 'pink' | 'violet' | 'green' | 'sun'; values: number[] }[]; foot?: string }
  | { t: 'callout'; title?: string; items: string[] }
  | { t: 'tests'; rows: { test: string; guards: string; checks: string; bar: string }[]; must: string[]; lacks: string; foot?: string }
  | { t: 'reasons'; stats: { label: string; value: string; line: string }[]; title: string; bars: { label: string; value: number; note?: string }[]; read: string }
  | { t: 'solution'; steps: { title: string; body: string }[]; shots: { src: string; caption: string }[]; read: string }
  | { t: 'tiles'; items: { label: string; value: string; line: string; pick?: boolean }[] }
  | { t: 'milestones'; items: { when: string; title: string; body: string }[]; end: { title: string; line: string } }
  | { t: 'dots'; story?: string }
  | { t: 'arch'; name: string }
  | { t: 'quote'; text: string; who: string }
  | { t: 'targets'; title: string; items: { value: string; label: string }[] }
  | { t: 'verdicts'; items: { claim: string; finding: string; verdict: string; tone: 'no' | 'mixed' | 'yes' }[] };

export type Section = { label: string; heading: string; blocks: Block[] };

export type CaseStudy = {
  slug: string;
  name: string;
  title: string;
  hero: string;
  heroCaption?: string;
  badge?: string;
  dek?: string;
  locked?: boolean;
  teaser?: string;
  /* an animation that opens the case, before the full story */
  lead?: string;
  link?: { label: string; href: string };
  meta: { label: string; value: string[] }[];
  sections: Section[];
};

export const cases: CaseStudy[] = [
  /* ------------------------------------------------------------------ Jesa AI */
  {
    slug: 'jesa-ai',
    lead: 'jesa',
    name: 'Jesa AI',
    title: 'Turning dense MBA coursework into personalised, adaptive learning',
    dek: 'As AI product manager, I helped shape Jesa AI, a study copilot that turns students’ own course materials into adaptive quizzes, flashcards and multilingual video explainers. My team won the Kelley AI PM Hackathon.',
    hero: img('cover.png'),
    badge: 'Winner, Kelley AI PM Hackathon 2025',
    meta: [
      { label: 'Role', value: ['AI Product Manager'] },
      { label: 'Focus', value: ['AI product strategy', 'User research', 'System architecture', 'Evaluation and guardrails'] },
      { label: 'Methods', value: ['Student interviews', 'Competitive benchmarking', 'Prototyping', 'PRD writing'] },
      { label: 'Year', value: ['2025'] },
    ],
    sections: [
      {
        label: 'Overview',
        heading: 'An AI study copilot for MBA students',
        blocks: [
          { t: 'p', text: 'Jesa AI is an AI-powered study copilot designed to help MBA students move beyond AI-generated summaries toward deeper understanding and long-term knowledge retention. Built during the Kelley AI PM Hackathon, Jesa transforms uploaded course materials into personalised quizzes, adaptive flashcards and multilingual video explainers that adapt to each student’s learning progress in real time.' },
        ],
      },
      {
        label: 'Problem',
        heading: 'Summarisation isn’t the same as learning',
        blocks: [
          { t: 'p', text: 'MBA students are expected to absorb large volumes of complex information while balancing recruiting, networking, leadership responsibilities and coursework. As these demands increase, many turn to AI tools to summarise readings, lecture notes and case studies simply to keep up.' },
          { t: 'p', text: 'While AI helps students consume information faster, it rarely helps them understand, retain or apply that knowledge. Students often finish reading a summary without knowing whether they’ve truly mastered the underlying concepts. We framed this as a knowledge assimilation problem, and that’s the challenge we set out to solve with Jesa AI.' },
          { t: 'quote', text: 'I juggle this with part-time work and it gets overwhelming. So most times I just don’t even bother to learn, I just ask ChatGPT to answer assignments for me.', who: 'MBA student, working part-time' },
        ],
      },
      {
        label: 'Research',
        heading: 'Ten student interviews revealed three recurring pain points',
        blocks: [
          { t: 'p', text: 'To validate whether this problem extended beyond our own experience, I conducted ten semi-structured interviews with Kelley MBA students.' },
          { t: 'list', items: [
            'Dense course materials that lacked adaptive explanations for different levels of prior knowledge.',
            'Technical concepts that were particularly challenging for career-switchers and international students, who often needed additional context beyond lectures and readings.',
            'A fragmented learning experience, with students switching between multiple AI tools for summaries, flashcards, quizzes and video explanations instead of having one study workflow.',
          ] },
          { t: 'quote', text: 'English is my second language, so most times I have to understand the meaning of some words before translating it into the context it needs.', who: 'International MBA student' },
          { t: 'p', text: 'I also benchmarked existing solutions such as ChatGPT, NotebookLM and Quizlet. Each excelled at specific tasks. None combined grounded content generation, adaptive learning and multimodal study formats within a single workflow built around a student’s own course materials.' },
        ],
      },
      {
        label: 'Solution',
        heading: 'Our solution',
        blocks: [
          { t: 'p', text: 'Jesa AI ingests any course document (PDF, DOCX, PPTX) and transforms it into a complete, adaptive learning system.' },
          { t: 'video', src: '/assets/cases/jesa-ai/demo.mp4', poster: '/assets/cases/jesa-ai/demo.webp', caption: 'Demo video of Jesa AI', autoplay: true },
          { t: 'p', text: 'The adaptive difficulty engine uses Item Response Theory (IRT) via scikit-learn to continuously calibrate quiz difficulty based on each student’s performance. The Retrieval-Augmented Generation (RAG) framework ensures the AI only cites content from the student’s own uploaded document. This removes the hallucination risk that makes general-purpose tools like ChatGPT a poor fit here.' },
        ],
      },
      {
        label: 'Product and AI architecture',
        heading: 'Product and AI architecture',
        blocks: [
          { t: 'p', text: 'I was the product manager on the team. I led the user research, competitive benchmarking and feature mapping, set the product strategy, authored the PRD and defined the end-to-end AI system architecture. Jefferson focused on financial viability, and Samuel shaped the technical implementation.' },
          { t: 'arch', name: 'jesa' },
          { t: 'points', items: [
            { title: 'Grounding responses with RAG', body: 'Every AI-generated output is grounded in the student’s uploaded course materials. This significantly reduced hallucinations and made explanations, quizzes and flashcards traceable to source content.' },
            { title: 'Adaptive learning', body: 'Instead of presenting identical questions to every student, Jesa adjusts quiz difficulty using IRT. As students show mastery, questions get harder. When they struggle, Jesa adds reinforcement.' },
          ] },
        ],
      },
      {
        label: 'Evaluation',
        heading: 'How evaluation shaped the product',
        blocks: [
          { t: 'p', text: 'We set acceptance thresholds before building, and our evaluations shaped what Jesa produces. Summaries had to be 90% accurate, 70% of quizzes had to feel “just right” in difficulty, and translation errors had to stay under 5%.' },
          { t: 'points', items: [
            { title: 'Expert review', body: 'Jefferson, our finance expert, reviewed generated summaries against the source material to hold them to the 90% accuracy bar.' },
            { title: 'Confidence scoring', body: 'Jesa reads the model’s log probabilities. Low-confidence answers carry a banner asking students to verify them against their course materials.' },
            { title: 'Source matching', body: 'Each output is checked against the text of the uploaded document. If it drifts, students see a note that it may not match their materials.' },
            { title: 'Translation checks', body: 'Back-translation tests, plus native-speaking MBA students reviewing translated summaries. Every translation is labelled as AI-generated, with a one-click feedback button.' },
          ] },
          { t: 'p', text: 'Beyond the hackathon, we planned validation in three phases. A closed MVP with 10 Kelley students tests accuracy and quiz calibration. A beta with 25 to 30 students tracks comprehension and study time. A pilot of 100 students runs an A/B test against traditional study.' },
        ],
      },
      {
        label: 'Guardrails',
        heading: 'Guardrails for safety, privacy and cost',
        blocks: [
          { t: 'points', items: [
            { title: 'Privacy before the model', body: 'Emails, phone numbers and card numbers are redacted before any text reaches the AI. Data is encrypted in transit and at rest, and OpenAI is set to zero data retention.' },
            { title: 'Hallucination reporting', body: 'Students can report an incorrect explanation. Any topic with an error rate above 2% is flagged for review.' },
            { title: 'Content filtering', body: 'Outputs are screened for profanity and bias. Anything flagged is regenerated.' },
            { title: 'Cost controls', body: 'Free users get 5 videos a week, and every user is capped at 100 requests an hour. This keeps compute costs predictable.' },
            { title: 'Graceful fallbacks', body: 'If a video fails, students get a text summary instead. FERPA and GDPR compliance means no student data is shared, and students can delete their data.' },
          ] },
        ],
      },
      {
        label: 'Metrics',
        heading: 'The success metrics we designed for',
        blocks: [{ t: 'targets', title: 'Targets for the MVP', items: [
          { value: '60%', label: 'Less study time each week, from 18 hours to 7' },
          { value: '3×', label: 'More pre-class engagement' },
          { value: '<5%', label: 'Hallucination reports, held down by RAG grounding' },
          { value: '50+', label: 'Net Promoter Score, benchmarked against Duolingo and Khan Academy' },
        ] }],
      },
      {
        label: 'Reflection',
        heading: 'What building Jesa taught me about AI product strategy',
        blocks: [
          { t: 'p', text: 'Winning the Kelley AI PM Hackathon validated the approach, from how we researched the problem to how we designed the solution. Beyond the win, building Jesa sharpened how I think about AI product strategy in every project since.' },
          { t: 'points', items: [
            { title: 'Responsible AI is a product decision.', body: 'Privacy-first design, hallucination prevention through RAG and FERPA compliance were built into the architecture from day one.' },
            { title: 'Narrow scope creates better products.', body: 'Rather than trying to reinvent studying, we focused on one critical moment, helping students move from passive reading to active learning. That focus let us address a clear user need within the constraints of a hackathon.' },
            { title: 'Product strategy is trade-off management.', body: 'We chose GPT-4 for answer quality despite higher costs, capped video generation to control compute expenses, and prioritised grounded responses over unrestricted generation to maximise user trust.' },
          ] },
          { t: 'img', src: img('team-win.webp'), alt: 'Semira and four others smiling with first-place medals after the Kelley AI PM Hackathon', caption: 'Celebrating first place at the Kelley AI PM Hackathon' },
          { t: 'h3', text: 'Team' },
          { t: 'list', items: ['Samuel Oduba, Software Engineer', 'Jefferson Aryettey, Financial Analyst'] },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ DigiLink */
  {
    slug: 'digilink',
    lead: 'digilink',
    name: 'DigiLink',
    title: 'Driving digital transformation in Edo State through design thinking',
    dek: 'I helped Edo State move from top-down to citizen-centred public services, training 100+ civil servants in design thinking and building a network of 20+ Digital Champions who now lead the work.',
    hero: img('ArNqIlh4WesAj1mxqLbSNz6L6lk.jpg'),
    heroCaption: 'Usability testing results from the design sprint user research',
    meta: [
      { label: 'Role', value: ['Service Design Consultant'] },
      { label: 'Focus', value: ['Citizen-centred service design', 'Change management', 'Capability building', 'Playbook development'] },
      { label: 'Methods', value: ['Design sprints', 'Field research', 'Usability testing', 'Workshop facilitation'] },
      { label: 'Year', value: ['2023'] },
    ],
    sections: [
      {
        label: 'Overview',
        heading: 'Changing how government delivers services',
        blocks: [
          { t: 'p', text: 'With one of Nigeria’s youngest populations and over 70% internet penetration, Edo State had strong digital potential. Real change in governance demands a shift in how public services are designed, delivered and experienced.' },
          { t: 'p', text: 'The DigiLink project was launched to embed user-centred design into the heart of government operations, transforming how problems are approached and how citizens are served.' },
        ],
      },
      {
        label: 'My role',
        heading: 'My role as a service design consultant',
        blocks: [
          { t: 'p', text: 'I worked with a multidisciplinary team to integrate design thinking into public sector workflows. I facilitated collaborative design sprints with civil servants across various agencies, led field research on critical state programmes, and co-developed the Edo State Design Sprint Playbook. The playbook is a practical guide that helps civil servants sustain design-led problem-solving long after our engagement.' },
          { t: 'img', src: img('bpkH2gkB9iXPP5haW4BiBvIM.jpeg'), caption: 'Edo State Government officials carrying out problem identification during design sprints' },
        ],
      },
      {
        label: 'Challenge',
        heading: 'The real challenge was adoption',
        blocks: [
          { t: 'p', text: 'Public services in Edo State were often designed and implemented from the top down, leading to inefficiencies, low adoption and fragmented citizen experiences. Many digital initiatives failed to resonate because they weren’t built with the end user in mind.' },
          { t: 'p', text: 'At the same time, there was deep scepticism toward new methods like design thinking. Most civil servants had never taken part in a design sprint, and some saw it as “too techie” or irrelevant to their work. Getting buy-in meant reintroducing design as a practical tool for solving real, everyday problems.' },
          { t: 'img', src: img('W8aJLhdD4ZLzoK59jfOGVNhF0C4.webp'), caption: 'Civil servants working through problem identification' },
        ],
      },
      {
        label: 'Approach',
        heading: 'Winning over sceptics in the first sprint',
        blocks: [
          { t: 'p', text: 'Our first sprint, especially Day 1, became a powerful turning point. Every detail, from the way sessions were facilitated to the co-creation exercises, was crafted to build confidence, foster collaboration and show how this approach could enhance existing workflows.' },
          { t: 'p', text: 'We began with team bonding exercises that helped break silos, then moved into collaborative problem-definition workshops. One highlight was a playful naming game where participants chose titles like “Chief Pixel Pusher” and “Idea Activator”. These lighthearted moments sparked energy and made the process feel approachable.' },
          { t: 'p', text: 'By Day 2, mindsets had shifted. Civil servants who once viewed design as “extra” now saw it as essential. They moved from passive participants to active problem solvers.' },
          { t: 'img', src: img('BDbxlSMK2GOuorHGA4HpIbA0BDs.webp'), caption: 'Edo State Government officials carrying out user research during a design sprint' },
        ],
      },
      {
        label: 'Edo Residency ID',
        heading: 'Proof on a real state programme',
        blocks: [
          { t: 'p', text: 'One of the most impactful applications of our approach was the Edo Residency ID programme. I co-led the user research effort alongside civil servants, running field interviews and usability tests with parents, traders, students and public workers.' },
          { t: 'p', text: 'Their feedback shaped the product at every level. We rewrote the onboarding flow to match how people naturally moved through registration, and simplified the language for every literacy level. Many residents didn’t understand why the ID mattered, so we reworked the value proposition to show its everyday benefits.' },
          { t: 'img', src: img('ekvuDM6NccSYEDTMrARvKVg09R4.webp'), caption: 'Government officials who took part in the Residency ID design sprint' },
        ],
      },
      {
        label: 'Making it last',
        heading: 'Building change that outlasts us',
        blocks: [
          { t: 'p', text: 'Training people is a programme. Change lasts when government teams can keep going without us. We built for that from the start.' },
          { t: 'points', items: [
            { title: 'Digital Champions', body: 'Of the 100+ civil servants we trained, 20+ became Digital Champions who now lead sprints themselves, without outside facilitators.' },
            { title: 'A playbook to keep going', body: 'I co-developed the Edo State Design Sprint Playbook, a practical guide that lets civil servants run design-led problem-solving long after our engagement.' },
            { title: 'Learning on live work', body: 'Civil servants ran field interviews and usability tests alongside us on the Residency ID, learning the method on a real programme.' },
          ] },
        ],
      },
      {
        label: 'Result',
        heading: 'A tangible culture shift across government teams',
        blocks: [
          { t: 'stats', items: [
            { value: '100+', label: 'Civil servants equipped with practical design skills' },
            { value: '20+', label: 'Internal Digital Champions trained to lead sprints' },
            { value: '1,000+', label: 'Sign-ups in the Edo Residency ID pilot' },
          ] },
          { t: 'p', text: 'This project proved that when design is truly collaborative, government innovation becomes inevitable.' },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ Selar Onboarding */
  {
    slug: 'selar-onboarding',
    lead: 'selar',
    name: 'Selar Onboarding',
    title: 'Reimagining an erroneous onboarding experience',
    dek: 'I redesigned onboarding around user intent for Selar’s three segments, cutting new user drop-off by 20% and customer support costs by 50% as the platform grew to 1.5 million users.',
    hero: img('UXxfZ43CKsJFJqjolDha8Lji4xk.png'),
    heroCaption: 'Selar’s new registration page',
    meta: [
      { label: 'Role', value: ['Product Designer'] },
      { label: 'Focus', value: ['Onboarding and activation', 'User segmentation', 'Customer support', 'Growth'] },
      { label: 'Methods', value: ['User research', 'Journey mapping', 'Support data analysis', 'Prototyping'] },
      { label: 'Year', value: ['2024'] },
    ],
    sections: [
      {
        label: 'Overview',
        heading: 'Empowering over 200,000 African creators',
        blocks: [
          { t: 'p', text: 'Selar is an e-commerce platform enabling African creators to sell digital products and services globally. With a footprint in over 15 African countries and a user base of 1 million, Selar has helped over 200,000 creators launch and profit from their knowledge.' },
        ],
      },
      {
        label: 'Problem',
        heading: 'An erroneous onboarding',
        blocks: [
          { t: 'p', text: 'I joined Selar as the sole product designer in 2023 with a clear mission to improve the platform’s user experience. One pressing challenge was the generic onboarding process, which caused a substantial number of users to drop off.' },
          { t: 'p', text: 'New users were often shown features irrelevant to their user type. Customers, for example, saw creator options like “view products” and “add bank details” immediately after signing up. The mismatch confused people and kept them from finding the features that mattered to them.' },
          { t: 'img', src: img('3oJT5kTueyU8oNd3hKMmnj85zg.png'), caption: 'Selar’s old registration page' },
        ],
      },
      {
        label: 'Users',
        heading: 'Who are the users of Selar?',
        blocks: [
          { t: 'p', text: 'Selar serves three very different users, and the old onboarding treated them all the same.' },
          { t: 'points', items: [
            { title: 'Creators', body: 'The backbone of Selar. They showcase and sell digital products and services, upload their offerings and manage their storefront.' },
            { title: 'Affiliates', body: 'Marketers who promote creators’ products. Their goal is to drive sales and earn commissions.' },
            { title: 'Customers', body: 'The end users who browse, buy and consume the digital offerings creators provide.' },
          ] },
        ],
      },
      {
        label: 'Touchpoints',
        heading: 'Identifying key user touchpoints',
        blocks: [
          { t: 'p', text: 'With a clearer picture of our users, I looked across the platform to find the key touchpoints where they interact with Selar, and how to optimise each for conversion and experience.' },
          { t: 'list', items: ['Chat widget', 'Onboarding page', 'Profile dashboard'] },
          { t: 'img', src: img('9ycVKqHLuC0Lo2ZcVm528kJKI.png'), caption: 'Key user touchpoints' },
        ],
      },
      {
        label: 'Solution',
        heading: 'The sweet feeling of being included',
        blocks: [
          { t: 'p', text: 'I used personalisation so every user feels included. Creators, affiliates and customers each get a tailored onboarding. Once registered, you choose why you’re using Selar, and that choice shapes the experience that follows.' },
          { t: 'img', src: img('yFaNJNtAkBnWtYnIrv7oLZa1x7Y.png'), caption: 'The new intent page added to Selar’s onboarding' },
          { t: 'h3', text: 'Flexibility at your fingertips' },
          { t: 'p', text: 'The tailored experience doesn’t lock users into one profile. An affiliate can switch to a creator or customer profile directly from their dashboard.' },
          { t: 'img', src: img('JXXLcgI2WupGcEgS69YNyXJi2I.png'), caption: 'Selar’s new customer dashboard' },
          { t: 'h3', text: 'Tailored dashboards' },
          { t: 'p', text: 'To complete the redesign, I designed custom dashboards for each user type, showing only the features essential to their needs. This reduced ambiguity across a diverse user base.' },
          { t: 'img', src: img('aPNFLsU8OUZxBZlGJrOjQUaQ.png'), caption: 'Selar’s new affiliate dashboard' },
        ],
      },
      {
        label: 'Support',
        heading: 'Optimising our chat widget',
        blocks: [
          { t: 'p', text: 'Selar’s chat widget runs on a third-party platform, Crisp, which limited customisation. I focused on optimising the experience across the places the widget appears.' },
          { t: 'list', items: ['Dashboard', 'Receipt', 'Landing page', 'Storefront'] },
          { t: 'p', text: 'I then mapped typical user journeys for each area, considering the context in which each segment would contact customer support.' },
          { t: 'img', src: img('14zatTiA0TpoA0PRotrK5qoKVs0.png'), caption: 'User journey map of the chat widget' },
          { t: 'p', text: 'The maps showed that serving the same how-to guides and contact options at every touchpoint wasn’t resolving queries. I partnered with Romoke, Selar’s Head of Customer Service, to analyse support tickets and user feedback and pinpoint the most common queries for each journey. With that data, I tailored the chat widget’s self-service content to each segment and touchpoint, reducing ticket volume.' },
          { t: 'img', src: img('j47Ux1FYWY7xKwd9aQYCrj1ABo.png'), caption: 'The new chat widget for receipts, landing pages and storefronts' },
        ],
      },
      {
        label: 'Decisions',
        heading: 'The trade-offs behind the redesign',
        blocks: [
          { t: 'points', items: [
            { title: 'Ask, don’t guess', body: 'An intent page adds one step to sign-up. In return, every user lands on the features that matter to them.' },
            { title: 'Personalise without locking in', body: 'Users can switch between creator, affiliate and customer profiles from their dashboard, so a tailored start never becomes a trap.' },
            { title: 'Improve the widget we had', body: 'Crisp, our third-party chat tool, limited customisation. Instead of replacing it, I tailored its content to each persona and location.' },
            { title: 'Let support data choose the content', body: 'With Selar’s Head of Customer Service, I used real user questions to decide what the widget shows in each place.' },
          ] },
        ],
      },
      {
        label: 'Result',
        heading: 'Growth in revenue and engagement by the end of 2024',
        blocks: [
          { t: 'stats', items: [
            { value: '$7M+', label: 'Platform revenue (GMV) processed' },
            { value: '1.5M', label: 'Users, up from 800k' },
            { value: '50%', label: 'Lower customer support operating cost' },
            { value: '20%', label: 'Lower new user drop-off' },
          ] },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ Jobified */
  {
    slug: 'jobified',
    lead: 'jobified',
    name: 'Jobified',
    title: 'Crafting a safe haven for hiring talent in Africa',
    dek: 'Out of 200+ hackathon teams, my team designed Jobified, a hiring platform that uses identity verification to stop fraud in remote hiring across Africa. It made the top 10.',
    hero: img('W5JV8GYb6Ec0FazQOUi7KMG0pmQ.png'),
    heroCaption: 'Jobified home page',
    meta: [
      { label: 'Role', value: ['Product strategy and design'] },
      { label: 'Focus', value: ['Identity verification', 'Remote hiring', 'Trust and safety'] },
      { label: 'Methods', value: ['User research', 'Problem framing', 'Prototyping'] },
      { label: 'Year', value: ['2022'] },
      { label: 'Recognition', value: ['Top 10 of 200+ teams'] },
    ],
    sections: [
      {
        label: 'Overview',
        heading: 'A safer way to hire remote talent in Africa',
        blocks: [
          { t: 'p', text: 'African businesses hiring remotely faced identity fraud among applicants, recruitment scams and a fragmented process that needed separate tools for verification, screening and assessment. Jobified is a SaaS platform that lets verified companies do all of this in one place, creating a secure environment for employers and job seekers.' },
        ],
      },
      {
        label: 'My role',
        heading: 'My role',
        blocks: [
          { t: 'p', text: 'Jobified was born at a hackathon focused on using identity verification tools to build impactful solutions. My team proposed a long-term answer to the growing problem of identity fraud in remote hiring.' },
          { t: 'p', text: 'I designed the product with Ibrahim Salami, the other designer on the team, from discovery to prototype. I also managed the team, prioritised features, set internal deadlines and tracked progress.' },
          { t: 'img', src: img('Zghh123vkk0el94A61hvHiTMI.gif'), caption: 'Jobified create-assessment flow' },
        ],
      },
      {
        label: 'Research',
        heading: 'Exploring existing solutions',
        blocks: [
          { t: 'p', text: 'We ran a competitive analysis of TestGorilla, DevSkiller, e-Verify, LinkedIn, PaycomChecker, GoodHire, Justworks and TriNet.' },
          { t: 'points', items: [
            { title: 'No holistic approach', body: 'Most solutions address one problem, so users switch between tools to handle identity verification, skill vetting and assessment.' },
            { title: 'No identity checks in skill tests', body: 'Assessment platforms lacked integrated identity verification, making it easy for applicants to have someone else take the test.' },
            { title: 'A new problem, recruitment fraud', body: 'Scammers were creating fake job listings to collect applicants’ personal information or money.' },
          ] },
          { t: 'img', src: img('5jncKzD7orMylgt8J8dC69BkGE.png'), caption: 'Problems with existing solutions' },
        ],
      },
      {
        label: 'Prioritisation',
        heading: 'Prioritising key features',
        blocks: [
          { t: 'p', text: 'Our findings validated an all-in-one platform where verified businesses can identify talent and screen and assess skills in one place. The MVP included the features that carry the value proposition.' },
          { t: 'list', items: ['Streamlined onboarding and verification', 'A monitored assessment system', 'Dashboards with data-driven insights', 'An intuitive assessment creation tool'] },
          { t: 'img', src: img('R9kNUKDRrDJWhrpAFbFD0ZBGtSc.png'), caption: 'User flow for businesses' },
          { t: 'h3', text: 'The applicant side' },
          { t: 'p', text: 'We designed for applicants going through verification and assessment too. Microcopy did a lot of work here. Clear, concise instructions and easy CTAs helped the experience feel trustworthy.' },
          { t: 'img', src: img('l6PwqzMHllpg1KcaByZBMZZlc.png'), alt: 'Jobified applicant user flow, from identity verification to the skill assessment' },
        ],
      },
      {
        label: 'Business view',
        heading: 'The business view',
        blocks: [
          { t: 'img', src: img('mqxdxdh7XiDu9adxO5BpVE5lKY.png'), alt: 'Jobified sign-up screen with the tagline Hire Safely' },
          { t: 'points', items: [
            { title: 'Get started in under 3 minutes', body: 'Businesses add their details and verify their company email to begin.' },
            { title: 'Verified businesses only', body: 'An extra layer of verification confirms every business is legitimate, which removes recruitment fraud for job seekers.' },
          ] },
          { t: 'img', src: img('K8BNEIbFKQDeutDlRaXW4ed1G4.gif'), alt: 'Recruiter onboarding walkthrough, from consent form to business verification' },
          { t: 'img', src: img('I8uTBMdF19S3S7S5lE2LtANULT0.png'), alt: 'Jobified screen for creating a new applicant verification' },
          { t: 'points', items: [
            { title: 'Applicant verification setup', body: 'Businesses upload their applicant list and Jobified sends each person a time-bound verification link.' },
            { title: 'Screening out unverified applicants', body: 'Once applicants verify, businesses shortlist the verified ones and invite them to a skills assessment.' },
          ] },
          { t: 'img', src: img('gBtQbMGASFqnW4aIaBxTOz7TirI.gif'), alt: 'Walkthrough of the verified applicants list for a product designer role' },
          { t: 'img', src: img('l3WKbuLjz4ZZmfysvpDAmQz9oI.gif'), alt: 'Walkthrough of creating a new skill assessment' },
          { t: 'points', items: [
            { title: 'A robust assessment tool', body: 'Businesses set the cut-off mark, time limit and role-specific questions, preview them, then share a link with applicants.' },
            { title: 'Data-driven insight', body: 'If an applicant is flagged for cheating, the system explains why. Businesses can also filter qualified candidates from every submission.' },
          ] },
          { t: 'img', src: img('HJalqOeGBtGLy4kCODRJorXeQk.png'), alt: 'Assessment results with a cheat card flagging a candidate who switched tabs' },
        ],
      },
      {
        label: 'Applicant view',
        heading: 'The applicant view',
        blocks: [
          { t: 'img', src: img('qJ8xHudhx8mk3PFD6g7moi8EEF4.gif'), alt: 'Applicant walkthrough of the consent form and identity verification steps' },
          { t: 'points', items: [
            { title: 'Applicant verification', body: 'Applicants open the link, fill in their details and take a selfie so Jobified can match them to their bio before the assessment.' },
            { title: 'Monitored assessments', body: 'Applicants are photographed at random during the test. The biometric check confirms the person who applied is the person taking it.' },
          ] },
          { t: 'img', src: img('8w6XFBNzHe9Zg5nStO9OTEM3jYI.png'), alt: 'Applicant assessment screen with questions and live webcam proctoring' },
        ],
      },
      {
        label: 'Reflection',
        heading: 'Top 10 finalists out of over 200 teams',
        blocks: [
          { t: 'p', text: 'This was my first hackathon, and an entirely new experience. Working at speed with tight deadlines taught me how to design and launch quickly, and how to manage a team to get there.' },
          { t: 'h3', text: 'Team' },
          { t: 'list', items: ['Ibrahim Salami, Product Designer II', 'Sultan Ayodele, UX Researcher'] },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ Show Love */
  {
    slug: 'show-love',
    lead: 'show-love',
    name: 'Show Love',
    title: 'Providing African creators an easy way to receive support',
    dek: 'I led product strategy and design for Show Love, a tipping product that gave Selar a new revenue stream. Within 12 months, 23,000 creators had joined and earned $30,000 in tips.',
    hero: img('d2BSIr9MUudggDWLO9on0lERL4.png'),
    heroCaption: 'Show Love landing page',
    meta: [
      { label: 'Role', value: ['Product Strategy and Design Lead'] },
      { label: 'Focus', value: ['Creator monetisation', 'New revenue streams', 'Market differentiation'] },
      { label: 'Methods', value: ['User research', 'Competitive analysis', 'Stakeholder alignment'] },
      { label: 'Year', value: ['2024'] },
    ],
    sections: [
      {
        label: 'Overview',
        heading: 'A new way to support creators, and a new revenue stream for Selar',
        blocks: [
          { t: 'p', text: 'African creators had no structured way to receive tips or gifts from their fans. Sales were the only real form of support, leaving little room for small gestures of appreciation.' },
          { t: 'p', text: 'We built Show Love, a tool that makes it easy for creators to receive tips and tokens of gratitude. Whether it’s ₦500 or $10, audiences now have a way to say thanks beyond words.' },
          { t: 'p', text: 'For Selar, Show Love opened a revenue stream beyond digital product sales.' },
        ],
      },
      {
        label: 'My role',
        heading: 'My role',
        blocks: [
          { t: 'p', text: 'I led product strategy with stakeholders, directed the end-to-end design of Show Love’s features and partnered with engineering to ship them well.' },
          { t: 'img', src: img('9k6AMyPRBvTK4bdrNAE1I4QREM.gif'), caption: 'A Show Love page' },
        ],
      },
      {
        label: 'Competitive edge',
        heading: 'A bet on African currencies',
        blocks: [
          { t: 'p', text: 'Competitors often limited tipping to a single currency. We bet on supporting more than ten African currencies, to win creators whose supporters live across the continent.' },
          { t: 'img', src: img('3ZV34u2cf6ZomGrKCLtrIWTJT2I.png'), caption: 'The Show Love dashboard with multiple currencies' },
        ],
      },
      {
        label: 'Research',
        heading: 'Research changed what we built',
        blocks: [
          { t: 'p', text: 'User research found that creators worried asking for tips might look like begging. That insight shaped the product. I designed a feature that lets creators personalise their tipping prompts and write custom thank-you messages. Creators use their own tone and language, which strengthens the bond with their fans.' },
          { t: 'img', src: img('aWtzrOPNs5dRwCosaRhKcVrE8.png'), caption: 'A Show Love thank-you note' },
        ],
      },
      {
        label: 'Ecosystem',
        heading: 'Tips that also drive product sales',
        blocks: [
          { t: 'p', text: 'Show Love is a Selar product. Every Show Love page has a section that sends fans to the creator’s Selar storefront. A tip becomes a path to a sale, and the bond between creators and their audiences grows.' },
          { t: 'img', src: img('WrB3lZZ1udEa6fg6iEHZMYpBs.gif'), caption: 'A creator’s storefront section on a Show Love page' },
        ],
      },
      {
        label: 'Trade-offs',
        heading: 'Speed over polish to hit the launch',
        blocks: [
          { t: 'p', text: 'The dashboard would take time to build, and we were working to a marketing deadline. I prioritised function over polish by reusing Selar’s design components. This let engineering move faster and we launched on time.' },
          { t: 'img', src: img('P7faxcN6EBUIbwaErRc2fmv8.png'), caption: 'The Show Love dashboard built from Selar’s reusable components' },
          { t: 'h3', text: 'Mobile-friendly design' },
          { t: 'p', text: '80% of Selar’s users are on mobile. I kept the mobile experience consistent with the web design so it feels seamless on every device.' },
          { t: 'img', src: img('mfJmY3c4yxsCoiOsjFVpHDvzM.png'), caption: 'Show Love page and dashboard on mobile', tall: true },
        ],
      },
      {
        label: 'Result',
        heading: 'Strong adoption and a new revenue stream for Selar',
        blocks: [
          { t: 'stats', items: [
            { value: '23,000', label: 'Creators within 12 months of launch' },
            { value: '$30,000', label: 'Creators’ first-year earnings from tips' },
            { value: 'New', label: 'Revenue stream beyond digital product sales' },
          ] },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ Blue */
  {
    slug: 'blue',
    lead: 'blue',
    name: 'Blue',
    title: 'Redefining peer-to-peer payments in Nigeria',
    dek: 'As founding product manager, I took Blue from idea to beta launch in six months, then grew it 100 times through retail partnerships.',
    hero: img('xbwWtbPfhfgqUu2Tutr5vKAz1Q.png'),
    heroCaption: 'BluePersonal screens',
    meta: [
      { label: 'Role', value: ['Founding Product Manager'] },
      { label: 'Focus', value: ['Product strategy', 'Feature prioritisation', 'Go-to-market', 'Partnerships'] },
      { label: 'Methods', value: ['User testing', 'Design systems', 'Agile delivery'] },
      { label: 'Year', value: ['2024'] },
    ],
    sections: [
      {
        label: 'Overview',
        heading: 'Redefining P2P payments in Nigeria',
        blocks: [
          { t: 'p', text: 'Africa’s P2P landscape was advancing, but Nigeria still faced fragmented payment flows and limited digital payment options for small businesses. Blue Fintech positioned QR and barcode payments as its core differentiator. Individuals pay seamlessly and businesses collect through QR and barcodes, solving a real weakness in Nigeria’s digital payments.' },
          { t: 'img', src: img('3Fjj2aNvNj6vd1nmxySsydB4JYY.png'), caption: 'BluePersonal home screen', tall: true },
        ],
      },
      {
        label: 'My role',
        heading: 'My role',
        blocks: [
          { t: 'p', text: 'As Blue’s founding product manager, I led developers and a designer to take BluePersonal and BlueBusiness from ideation to beta launch. I owned product strategy and feature prioritisation, oversaw the design of key features, built a design system for later iterations and ran the team in agile cycles.' },
        ],
      },
      {
        label: 'Decisions',
        heading: 'The calls that shaped Blue',
        blocks: [
          { t: 'points', items: [
            { title: 'Lead with QR and barcodes', body: 'Small businesses lacked easy ways to collect payments. Making QR and barcode payments the core of Blue gave it a clear edge over other P2P apps.' },
            { title: 'Let anyone receive money', body: 'Paying by phone number meant people without Blue could still be paid. It added a step for recipients but widened Blue’s reach beyond existing users.' },
            { title: 'Let testing reshape the home screen', body: 'When testing showed Send, Receive, Top-up and Withdraw hid our QR ecosystem, I changed them to Scan, Pay, Receive and Wallet.' },
            { title: 'Cut costs without cutting scope', body: 'Moving to new vendors lowered recurring infrastructure costs by 50%, and Blue still launched on schedule.' },
            { title: 'Grow through the right partners', body: 'I identified the retail businesses best placed to drive adoption and structured partnerships that benefited both sides. They became Blue’s main growth engine.' },
          ] },
        ],
      },
      {
        label: 'Product',
        heading: 'Many ways to send, collect and request money',
        blocks: [
          { t: 'p', text: 'Blue is a fast P2P payment platform for individuals (BluePersonal) and businesses (BlueBusiness). Users send, collect and request money by QR code, barcode, phone number, USSD and direct transfer between Blue accounts.' },
          { t: 'img', src: img('EFAZGG6kTcMLu1oKw7dbShmnl6Y.png'), caption: 'BluePersonal payment options' },
          { t: 'h3', text: 'Direct transfers at zero cost' },
          { t: 'p', text: 'I designed Blue-to-Blue transfers to make frequent payments effortless, with two features that remove friction.' },
          { t: 'points', items: [
            { title: 'Recently paid users', body: 'Pick from a list of people you’ve paid before for quick repeat payments.' },
            { title: 'Beneficiaries', body: 'Search for and pay saved contacts in a few taps.' },
          ] },
          { t: 'img', src: img('YBxYHvDk74F3v18BEWpWqOxN8.png'), caption: 'Direct transfer flow' },
          { t: 'h3', text: 'Paying by phone number' },
          { t: 'p', text: 'To reach beyond Blue users, people can sync their contacts and pay any phone number. Recipients can download Blue to receive the money or send it straight to their bank account, which broadened our reach.' },
          { t: 'img', src: img('27Dbz1GtfZYewxqTQKDMbnBrD4.png'), caption: 'Paying by phone number' },
        ],
      },
      {
        label: 'Ecosystem',
        heading: 'A financial ecosystem for individuals and businesses',
        blocks: [
          { t: 'p', text: 'Blue built its ecosystem around QR codes and barcodes. Businesses collect by scanning a customer’s Blue code, and individuals pay by scanning a BlueBusiness code.' },
          { t: 'img', src: img('aO3c3I8B2i5dTzuAKYrM5HQEA.png'), caption: 'BlueBusiness desktop view for receiving payments' },
          { t: 'p', text: 'A BlueBusiness user scans a BluePersonal code. The customer then receives a payment request with the due date, business details and amount, which builds transparency and trust.' },
          { t: 'img', src: img('O5Th2TYBIIEZ1f2EbeoFjKsFvQ.png'), caption: 'Paying by barcode or QR scan' },
        ],
      },
      {
        label: 'Testing',
        heading: 'User testing reshaped the home screen',
        blocks: [
          { t: 'p', text: 'The first home screen showed Send, Receive, Top-up and Withdraw. Testing showed these buttons hid the convenience of our QR and barcode ecosystem, so I changed them to Scan, Pay, Receive and Wallet.' },
          { t: 'p', text: 'I kept Receive in the top four to reinforce the P2P idea and keep money flowing within Blue. Users also liked how easy it became to share their wallet ID or QR code.' },
          { t: 'img', src: img('0MVUJIMdAfcn6poYUNZ1sAFVBok.png'), caption: 'Initial and final iterations' },
        ],
      },
      {
        label: 'Result',
        heading: 'Launched on schedule in six months, with strong beta adoption',
        blocks: [
          { t: 'stats', items: [
            { value: '50,000+', label: 'Users, up from 500, driven by the retail partnerships I identified' },
            { value: '50%', label: 'Lower recurring infrastructure costs through new vendors' },
            { value: '6 months', label: 'From idea to beta launch' },
          ], tone: 'blue' },
          { t: 'p', text: 'Blue grew 100 times in six months. That traction strengthened investor confidence, and management is now pursuing Series A funding.' },
        ],
      },
    ],
  },
  /* ------------------------------------------------------------------ CogentHubCX */
  {
    slug: 'cogenthub',
    name: 'Cogenthubcx.ai',
    teaser: 'Designing an AI sales intelligence tool for health insurance',
    title: 'Designing an AI sales intelligence tool for health insurance',
    dek: 'CogentHubCX.ai wanted to sell its AI customer experience services to health insurers. I defined the product requirements and architecture for a tool that helps its sales team research buyers and prepare outreach.',
    hero: img('cover.png'),
    heroCaption: 'Cogenthubcx.ai',
    meta: [
      { label: 'Role', value: ['AI Product Manager'] },
      { label: 'Focus', value: ['AI product strategy', 'Sales intelligence', 'Product requirements'] },
      { label: 'Methods', value: ['PRD writing', 'System architecture', 'Prototyping with Base44 and the Anthropic API'] },
      { label: 'Year', value: ['2026'] },
    ],
    sections: [
      {
        label: 'Overview',
        heading: 'The brief',
        blocks: [
          { t: 'p', text: 'CogentHubCX.ai helps B2B companies use AI in customer experience while keeping people in charge of important decisions. Through the Kelley Business Marketing Academy, they asked my team to help them sell to health insurance companies, a market with long buying cycles and strict compliance rules.' },
          { t: 'p', text: 'My team researched how insurers buy. I turned that research into a working prototype and wrote the product requirements document, including the architecture. The tool is projected to cut the time the sales team spends researching buyers by 30%.' },
        ],
      },
      {
        label: 'Problem',
        heading: 'Why selling to insurers is hard',
        blocks: [
          { t: 'p', text: 'At a health insurer, four people shape an AI purchase. The CIO checks security and integration. The CFO approves the budget. An operations lead champions the idea inside the company. A newer AI governance group reviews ethics and compliance and can stop the deal.' },
          { t: 'p', text: 'Each of these buyers needs different proof at a different point in the journey. The sales team was researching each account by hand and sending the same message to everyone. Our interviews also showed that insurers trust referrals and conferences far more than cold outreach.' },
          { t: 'stats', items: [
            { value: '4', label: 'Buyers who shape every AI purchase' },
            { value: '80+', label: 'Decision-maker profiles reviewed by the team' },
            { value: '100+', label: 'Industry reports and filings analysed' },
          ] },
        ],
      },
      {
        label: 'Users',
        heading: 'Who the tool is for',
        blocks: [
          { t: 'p', text: 'The primary user is CogentHubCX’s marketing and sales team. They need to know who to contact at an insurer, what each person cares about, which channels they trust and what to say at each stage. A second user is the account owner who reviews every message before it goes out.' },
        ],
      },
      {
        label: 'Requirements',
        heading: 'What the product needs to do',
        blocks: [
          { t: 'p', text: 'I wrote the requirements around the jobs the sales team does every week.' },
          { t: 'points', items: [
            { title: 'Buyer profiles', body: 'One profile for each buyer type, covering their pressures, trusted channels, signals that build trust, key moments, a playbook and what to avoid.' },
            { title: 'Journey map', body: 'Five stages from unaware to deciding, showing when each buyer gets involved and what content they need.' },
            { title: 'Account research', body: 'AI pulls pain points and buyer roles for a target account from Salesforce, interview insights and industry research.' },
            { title: 'Message drafting', body: 'AI drafts outreach for the right buyer and stage, using templates written from our interviews.' },
            { title: 'Review queue', body: 'Every AI draft waits for a logged human approval before anyone sends it.' },
            { title: 'Buyer briefs', body: 'One-page summaries the team can export before a call or a conference meeting.' },
          ] },
        ],
      },
      {
        label: 'Architecture',
        heading: 'How the product works',
        blocks: [
          { t: 'p', text: 'I designed the product in four layers. The diagram shows the architecture as specified in the PRD.' },
          { t: 'img', src: img('architecture.png'), caption: 'The product architecture' },
          { t: 'h3', text: 'A knowledge base the AI can search' },
          { t: 'p', text: 'All buyer data sits in one knowledge base. It holds our interview transcripts, industry research, compliance documents and account data from Salesforce. Contact details and activity come in through the CRM, which keeps one record for every buyer. The AI answers only from what it finds here, so each draft can point back to a source.' },
          { t: 'h3', text: 'What the Anthropic API does' },
          { t: 'p', text: 'When a salesperson opens an account, the system first retrieves that account’s Salesforce record along with the interview insights and research most relevant to it. Claude then matches each contact to one of the four buyer types, using their title, department and past activity. It returns the buyer type, a confidence level and the evidence behind it. If confidence is low, a person decides.' },
          { t: 'p', text: 'Next, Claude reads recent CRM activity to place each buyer in a journey stage. A first touch, a reply or a booked meeting each point to a different stage. Finally, it drafts a message for that buyer and stage, grounded in the retrieved insights.' },
        ],
      },
      {
        label: 'Governance',
        heading: 'Checks before anything reaches a buyer',
        blocks: [
          { t: 'p', text: 'I borrowed ideas from Sierra, which builds AI agents for customer experience. Sierra uses supervisor agents that review responses, and it tests agents against simulated customers before launch. I adapted both for a sales setting.' },
          { t: 'points', items: [
            { title: 'Supervisor check', body: 'A second Claude call reviews every draft against clear rules. It flags unproven ROI claims, any patient data, and compliance claims that don’t link to a document.' },
            { title: 'Human approval', body: 'A person approves every message, and the approval is logged. Referrals, demos and commercial conversations stay fully human.' },
            { title: 'Simulation tests', body: 'Before a new prompt or template goes live, it is tested against simulated buyers, such as a cautious CIO or a cost-focused CFO. A separate model grades accuracy, tone and compliance.' },
            { title: 'Monitoring', body: 'Edits and rejections are logged. They show which prompts need work.' },
          ] },
        ],
      },
      {
        label: 'Roadmap',
        heading: 'Three phases from prototype to scale',
        blocks: [
          { t: 'points', items: [
            { title: 'Phase 1, now', body: 'Technical and economic buyer profiles, ten outreach templates across all five stages, and the review queue. Runs on Base44’s free tier.' },
            { title: 'Phase 2, later in 2026', body: 'CRM integration, all four buyer types and two more industries. About $80 a month.' },
            { title: 'Phase 3, 2027', body: 'Lead scoring, account-based automation and a white-label version for enterprise clients. About $500 or more a month.' },
          ] },
        ],
      },
      {
        label: 'Risks',
        heading: 'What could go wrong',
        blocks: [
          { t: 'points', items: [
            { title: 'Skipping human review under pressure', body: 'The review queue cannot be bypassed. No AI message reaches a buyer without a logged approval.' },
            { title: 'Claims running ahead of compliance proof', body: 'Every buyer conversation starts with HIPAA and SOC 2 documentation.' },
            { title: 'Content quality slipping as the tool grows', body: 'Each template has an owner, and new content is reviewed before release.' },
            { title: 'Running out of platform credits', body: 'Move to a paid plan before real accounts go live, with an alert at 70% of the monthly limit.' },
          ] },
        ],
      },
      {
        label: 'Reflection',
        heading: 'What I learned',
        blocks: [
          { t: 'p', text: 'Writing the PRD forced every recommendation to become a specific feature, rule or cost. The interviews shaped those decisions more than any report. They showed how long insurers take to buy and why every message needs a person behind it.' },
          { t: 'h3', text: 'Team' },
          { t: 'list', items: ['Shravani Kharote, Team Lead and Research', 'Valeria Naldos, Research and Framework Design', 'Micah Jackson, Research and AI Integration'] },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ The Heritage Group (locked) */
  {
    slug: 'heritage',
    name: 'The Heritage Group',
    locked: true,
    teaser: 'The business case for licensing a university patent',
    title: 'The business case for licensing a university patent',
    dek: 'The Heritage Group was weighing a licence for a university patent on longer-lasting asphalt. I built the commercial case, sizing an $8.3B US market and structuring a staged $150k research investment with $9M to $28M a year of profit upside.',
    hero: img('cover.png'),
    meta: [
      { label: 'Role', value: ['Commercialisation Lead'] },
      { label: 'Focus', value: ['Technology commercialisation', 'Pricing', 'Market sizing', 'Go-to-market'] },
      { label: 'Methods', value: ['Patent evaluation', 'Pricing analysis', 'Market sizing'] },
      { label: 'Year', value: ['2026'] },
    ],
    sections: [
      {
        label: 'Summary',
        heading: 'Our recommendation',
        blocks: [
          { t: 'chapter', c: {"tone": "heritage", "title": "The case at a glance", "steps": ["Heritage, a family-owned asphalt company, asked whether to license an **LSU patent** on a polymer that helps roads resist summer rutting and winter cracking.", "The patent is granted, but **nobody has shown it working** in real asphalt. Any money committed now is a bet on results no one has seen.", "I priced the polymer on the value it creates for the buyer. Roads have to last **at least 15% longer**, or Heritage loses money on every ton.", "Heritage charges half the saving it creates. Against the **$7.50 polymer**, only a significant or exceptional result makes money.", "Sales start in Indiana in year 3 and reach **$47.1M a year by year 7**, across 2.53M tons of premium binder.", "Our call was to **commit in stages**. Fund $150k of lab research first, then pilot and license only if the results clear the bar."], "summary": "Heritage asked whether to license an unproven LSU asphalt patent. Roads must last 15% longer to profit, a strong result keeps $3.52 to $11.12 a ton and revenue reaches $47.1M a year by year 7. We recommended committing in stages, starting with $150k of research.", "data": {"kind": "road", "road": {"problem": {"ruts": "Summer rutting", "cracks": "Winter cracking"}, "unproven": {"lane": "The polymer lane", "note": "Granted on paper, never laid"}, "life": {"label": "Road life", "today": {"label": "Today’s road", "value": 10, "show": "10 years"}, "better": {"label": "With the polymer, at the bar", "value": 11.5, "show": "11.5 years, +15%"}}, "price": {"cost": {"label": "Polymer cost", "value": 7.5, "show": "$7.50 a ton"}, "items": [{"label": "Incremental", "value": 5.45, "show": "$5.45"}, {"label": "Significant", "value": 11.02, "show": "$11.02"}, {"label": "Exceptional", "value": 18.62, "show": "$18.62"}], "win": "Profit", "lose": "Loss"}, "ramp": {"label": "Revenue by year, exceptional result", "items": [{"label": "Year 3", "value": 3.1, "show": "$3.1M"}, {"label": "Year 4", "value": 9.3, "show": "$9.3M"}, {"label": "Year 5", "value": 19.2, "show": "$19.2M"}, {"label": "Year 6", "value": 36.4, "show": "$36.4M"}, {"label": "Year 7", "value": 47.1, "show": "$47.1M"}]}, "gates": {"note": "Each gate opens only if the stage before it succeeds", "items": [{"label": "Lab research", "value": 150, "show": "$150k", "sub": "6 to 9 months"}, {"label": "Road pilot", "value": 350, "show": "$350k", "sub": "If significant or better"}, {"label": "Licence", "value": 100, "show": "$100k", "sub": "Fee plus 2 to 5%"}]}}}} },
          { t: 'p', text: 'We recommended that Heritage fund about $150k of lab research before committing to a licence. The patent is granted, but nobody has shown it working in real asphalt yet. If the lab results show roads lasting at least 15% longer, the opportunity is worth $9M to $28M a year in profit. Below that level, Heritage would lose money on every ton sold.' },
          { t: 'img', src: img('slide-01.png'), alt: 'Title slide, Shape memory polymer asphalt patent evaluation and recommendation, with a close-up of the patent plaque' },
        ],
      },
      {
        label: 'Background',
        heading: 'What the patent claims to do',
        blocks: [
          { t: 'p', text: 'The Heritage Group is a family-owned industrial company with a large asphalt and paving business. Its innovation team asked us to evaluate LSU patent US 10,954,390. The patent covers a shape memory polymer added to asphalt binder. It is meant to recover its shape in summer heat, which reduces rutting, and expand in winter cold, which reduces cracking.' },
          { t: 'p', text: 'Heritage needed to know whether the technology was worth licensing, and how to commit money without betting on results nobody had seen.' },
        ],
      },
      {
        label: 'Approach',
        heading: 'How we split the work',
        blocks: [
          { t: 'p', text: 'We broke the decision into three questions and each took one.' },
          { t: 'points', items: [
            { title: 'Does it work?', body: 'Neleena reviewed the patent, what has been proven and which lab tests would show success.' },
            { title: 'Where would it sell?', body: 'Erjon scored possible uses by cost of failure, fit with Heritage’s sales channels, speed and volume.' },
            { title: 'Is it worth it?', body: 'I built the pricing, the value at each possible lab result, the market size and the go-to-market plan.' },
          ] },
          { t: 'p', text: 'We worked closely with Heritage’s technical expert and Director of Enterprise Innovation. Our numbers drew on FHWA, NAPA, USPTO and supplier data.' },
        ],
      },
      {
        label: 'Technology',
        heading: 'Granted, but not yet proven',
        blocks: [
          { t: 'p', text: 'The patent runs until June 2039 and covers the US only. It lists one inventor, and his spin-out company appears inactive. Four standard lab tests would show whether the polymer works. To be profitable, it has to work at 5 lb of polymer per ton of asphalt or less. Heritage would also need a new supplier for the polymer.' },
          { t: 'tests', rows: [
            { test: 'MSCR', guards: 'Summer rutting', checks: 'Does it spring back after hot, heavy loading?', bar: '50%+ more recovery' },
            { test: 'BBR', guards: 'Winter cracking', checks: 'Does it stay flexible in the cold?', bar: '30%+ lower stiffness' },
            { test: 'Storage', guards: 'Separation', checks: 'Does the polymer stay mixed in a hot tank?', bar: 'Near-zero separation' },
            { test: 'LAS', guards: 'Fatigue', checks: 'How many load cycles before it cracks?', bar: '3x fatigue life' },
          ], must: ['Works at 5 lb or less per ton of road', 'Blends with plain or SBS binder', 'Polymer at or below $1.50 per lb'], lacks: 'A supplier of crosslinked cis-polybutadiene. Making it in-house would need capital.', foot: 'Bars measured against standard polymer-modified binder (PG 76-22). Sources: Heritage technical expert, AASHTO T 350, T 313 and TP 101, ASTM D7173.' },
        ],
      },
      {
        label: 'Applications',
        heading: 'Where to sell first',
        blocks: [
          { t: 'p', text: 'Busy state highways ranked first. Road failures there are expensive, and Heritage already sells to state transport departments. Airports and roads in disaster-prone areas came next. Racing tracks buy too little asphalt to matter, and state agencies will not accept track results as proof for public roads.' },
          { t: 'matrix', cols: ['Failure cost', 'Channel fit', 'Speed', 'Tonnage'], rows: [
            { name: 'High-stress roads', scores: [2, 2, 1, 2], verdict: 'Build first', pick: true },
            { name: 'Airports', scores: [2, 1, 0, 1], verdict: 'Phase 2' },
            { name: 'Disaster-prone roads', scores: [2, 1, 0, 1], verdict: 'Phase 2' },
            { name: 'Public-private concessions', scores: [2, 0, 0, 0], verdict: 'Phase 3' },
            { name: 'Racing surfaces', scores: [0, 1, 2, 0], verdict: 'Marketing only' },
          ], foot: 'Three bars mean strong for Heritage, one means weak. Ratings are team judgement.' },
        ],
      },
      {
        label: 'Business case',
        heading: 'Pricing the polymer on the value it creates',
        blocks: [
          { t: 'p', text: 'I priced the product from the buyer’s point of view. A state transport department pays about $120 for a ton of asphalt that lasts ten years. If the polymer makes the road last longer, each year of road costs less. Heritage would charge half of that saving as a premium, leaving the other half with the buyer.' },
          { t: 'p', text: 'The polymer costs about $7.50 per ton in every scenario. That fixed cost makes the lab result decisive. With small improvements, Heritage loses money on each ton. With a significant result it keeps $3.52 a ton, and with an exceptional result it keeps $11.12.' },
          { t: 'chapter', c: {"static": true, "tone": "heritage", "title": "Pricing the patent at each lab result", "steps": ["Every ton needs about **$7.50 of polymer**, whatever the lab result. The premium has to clear that line.", "**No better.** The road lasts about 2.5% longer. Heritage could charge $1.46 a ton and loses $6.04.", "**Incremental.** About 10% longer. The $5.45 premium still loses $2.05 a ton.", "**Significant.** About 22.5% longer. The $11.02 premium keeps **$3.52 a ton**, a 32% margin.", "**Exceptional.** About 45% longer. The $18.62 premium keeps **$11.12 a ton**, a 60% margin."], "summary": "Heritage charges half the saving it creates for the buyer. Against a fixed $7.50 polymer cost, only significant and exceptional results make a profit.", "data": {"kind": "bars", "line": {"label": "Polymer cost", "value": 7.5, "show": "$7.50"}, "max": 20, "win": "Profit", "lose": "Loss", "items": [{"label": "No better", "value": 1.46, "show": "$1.46"}, {"label": "Incremental", "value": 5.45, "show": "$5.45"}, {"label": "Significant", "value": 11.02, "show": "$11.02"}, {"label": "Exceptional", "value": 18.62, "show": "$18.62"}]}} },
          { t: 'h3', text: 'Market size' },
          { t: 'sizes', items: [
            { tier: 'TAM', value: '$8.3B', label: 'All US asphalt mix a year', note: '443.5M tons', share: 1 },
            { tier: 'SAM', value: '$1.24B', label: 'The 15% that uses modified binder', note: '66.5M tons', share: 0.149 },
            { tier: 'SOM', value: '$47.1M', label: 'What Heritage can reach first', note: '2.53M tons', share: 0.0057 },
          ], foot: 'Annual premium at the exceptional price of $18.62 a ton.' },
          { t: 'h3', text: 'Revenue projection' },
          { t: 'p', text: 'I turned the go-to-market plan into a year-by-year revenue build. Nothing sells while the research and pilot run in years 0 to 2. Sales start in Indiana in year 3, then add neighbouring states, airports and a public-private concession, reaching all 2.53M tons by year 7.' },
{ t: 'chapter', c: {"static": true, "tone": "heritage", "title": "Projected revenue and profit by year", "steps": ["Nothing sells in **years 0 to 2** while the research and road pilot run.", "Sales start in **Indiana in year 3**, about $3.1M of revenue once the state approves the binder.", "Two or three neighbouring states and then airports take revenue to **$19.2M by year 5**.", "A public-private concession and the full market reach **$47.1M a year by year 7**, with $26.7M of profit at an exceptional result and $8.1M at a significant one."], "summary": "Revenue at an exceptional result ramps from zero in years 0 to 2 to $3.1M in year 3, $19.2M in year 5 and $47.1M by year 7. Profit reaches $26.7M, or $8.1M at a significant result.", "data": {"kind": "ramp", "unit": "$", "reveal": [0, 1, 3, 5], "years": ["0 to 2", "3", "4", "5", "6", "7+"], "series": [{"name": "Revenue", "values": [0, 3.1, 9.3, 19.2, 36.4, 47.1]}, {"name": "Profit, exceptional", "values": [0, 1.7, 5.3, 10.9, 20.6, 26.7]}, {"name": "Profit, significant", "values": [0, 0.5, 1.6, 3.3, 6.2, 8.1]}]}} },
          { t: 'p', text: 'Profit is after polymer cost and a 3% royalty, and the pace of the ramp is a team estimate. Heritage turns cash positive in year 3 or 4, with a ten-year net present value of $21M to $71M at a 10% discount rate.' },
          { t: 'p', text: 'I also tested how high the polymer price could go. A significant result still breaks even at $2.20 per lb, and an exceptional one at $3.70, against our planning price of $1.50. The biggest risk sits in the lab result, not the supply cost.' },
        ],
      },
      {
        label: 'Requirements',
        heading: 'What has to be true to commercialise it',
        blocks: [
          { t: 'list', items: [
            'Roads last at least 15% longer in lab testing.',
            'The polymer works at 5 lb per ton or less.',
            'A supplier can provide it at about $1.50 per lb.',
            'It mixes with standard binder and stays mixed in a hot storage tank.',
            'Indiana’s transport department approves it after a road trial.',
            'LSU shares its lab data, and a patent search confirms no one else’s rights get in the way.',
          ] },
        ],
      },
      {
        label: 'Go-to-market',
        heading: 'Prove it, qualify it, then scale it',
        blocks: [
          { t: 'p', text: 'The plan has three phases. First, lab tests show which result level the polymer reaches. Next, a road trial with Indiana’s transport department earns a place on its approved list. Finally, Heritage sells the premium binder through its existing asphalt terminals.' },
          { t: 'phases', items: [
            { name: 'Prove', when: 'Months 1 to 9', goal: 'Show which result level the polymer reaches', owner: 'HRG lab and LSU', exit: 'Significant or better' },
            { name: 'Qualify', when: 'Months 10 to 30', goal: 'Prove it on a real road and win approval', owner: 'Milestone and AMI', exit: 'On INDOT’s approved list' },
            { name: 'Scale', when: 'Year 3 onward', goal: 'Sell premium binder at volume', owner: 'AMI terminals', exit: '$9M to $28M profit a year' },
          ] },
        ],
      },
      {
        label: 'Recommendation',
        heading: 'Commit in stages',
        blocks: [
          { t: 'points', items: [
            { title: 'Start with research', body: 'About $150k over six to nine months to learn the result level, the dose and whether the polymer stays mixed.' },
            { title: 'Check the first gate', body: 'LSU shares its dose and lab data before any money moves.' },
            { title: 'Check the second gate', body: 'If results are significant or better, run a $300k to $400k road pilot. If not, pass.' },
            { title: 'Then license', body: 'An upfront fee plus a 2 to 5% royalty, which still leaves Heritage $8M to $27M a year.' },
          ] },
          { t: 'chapter', c: {"static": true, "tone": "heritage", "title": "The initial investment", "steps": ["Heritage starts with **$150k of sponsored research** at LSU, six to nine months to learn the result level and the dose.", "If the gate clears, a **$350k road pilot** on a Milestone job tests real rutting and cracking.", "A **$100k licence fee** placeholder secures the rights. Peak cash in is about **$0.6M**."], "summary": "The initial investment is about $0.6M: $150k of research, a $350k pilot and a $100k licence fee.", "data": {"kind": "stack", "total": "$0.6M", "totalLabel": "Peak cash in", "segments": [{"label": "Sponsored research", "value": 0.15, "show": "$150k", "sub": "6 to 9 months"}, {"label": "Road pilot", "value": 0.35, "show": "$350k", "sub": "2 years"}, {"label": "Licence fee", "value": 0.1, "show": "$100k", "sub": "placeholder"}]}} },
          { t: 'chapter', c: {"static": true, "tone": "heritage", "title": "The continuation gate", "steps": ["Every pathway starts with **sponsored research**, about $150k.", "The lab result is the **gate**. No money for a pilot moves until it is known.", "**Significant or better** leads to a $300k to $400k road pilot.", "A successful pilot leads to a **licence**, an upfront fee plus a 2 to 5% royalty, which still leaves Heritage $8M to $27M a year.", "**Incremental or below** loses money on every ton. Heritage passes and keeps the evidence."], "summary": "Research first. If the lab result is significant or better, pilot and then license. If it is incremental or below, pass.", "data": {"kind": "tree", "start": {"label": "Research", "value": 150, "show": "$150k", "sub": "6 to 9 months"}, "gate": "Gate", "yesLabel": "Significant or better", "noLabel": "Incremental or below", "yes": {"label": "Road pilot", "value": 350, "show": "$300k to $400k", "sub": "2 years"}, "then": {"label": "Licence", "value": 0, "show": "Fee + 2 to 5%", "sub": "US to 2039"}, "no": {"label": "Pass", "value": 0, "show": "Keep the evidence", "sub": "Revisit later"}}} },
        ],
      },
      {
        label: 'Team',
        heading: 'Who I worked with',
        blocks: [
          { t: 'list', items: ['Neleena Paul, Technology assessment', 'Erjon Tafaj, Risk and pathway'] },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ Elevate Ventures (locked) */
  {
    slug: 'elevate',
    name: 'Elevate Ventures',
    locked: true,
    teaser: 'Stress-testing a medtech investment thesis',
    title: 'Stress-testing a medtech investment thesis',
    dek: 'A due diligence engagement for Elevate Ventures on a medtech start-up’s $1.4M pre-seed round. I led the unit economics, market sizing and go-to-market workstreams, and helped turn a pass into a clear path to an investable company.',
    hero: img('cover.png'),
    badge: 'Winner, Elevate Ventures Competition 2026',
    meta: [
      { label: 'Role', value: ['Due diligence lead for unit economics, market sizing and go-to-market'] },
      { label: 'Focus', value: ['Venture due diligence', 'Market sizing', 'Unit economics', 'Go-to-market strategy'] },
      { label: 'Methods', value: ['Clinician interviews', 'Bottom-up market sizing', 'Financial modelling'] },
      { label: 'Year', value: ['2026'] },
    ],
    sections: [
      {
        label: 'Summary',
        heading: 'A pass today, with a path to yes',
        blocks: [
          { t: 'chapter', c: {"tone": "elevate", "title": "The case at a glance", "steps": ["**Kinesa Health** makes a handheld device that measures soft-tissue therapy. The founders believe patients quit therapy because they cannot see their progress.", "A pre-revenue medtech start-up asked Elevate for **$1.4M**. Our due diligence tested five things. How big is the market? What is the business model? Does it solve a real problem? Do the unit economics work? Will customers pay?", "**How big is the market?** The founders pitched $17.8B. My bottom-up rebuild found **$820M**, about 22 times smaller.", "**What is the business model?** It was pitched as software, but software is only **6.4%** of the 2027 plan. It is a device business with a software layer.", "**Does it solve a real problem?** The device shows patients their progress. Our 12 clinician interviews ranked that **third** as a reason patients stop, behind cost and scheduling.", "**Do the unit economics work?** Payback runs **60.7 months** on a device built to last 36.", "**Will customers pay?** Five trial sites are lined up, but there are **no paying customers** and only a two-site pilot.", "Five questions, five gaps. We recommended **passing on the note**, with four milestones that would bring Elevate back."], "summary": "A pre-revenue medtech start-up asked for $1.4M. Against five committee questions, the market was $820M not $17.8B, software was 6.4% of revenue, measurement ranked third as a reason patients stop, payback ran 60.7 months on a 36-month device and no customer had paid. We recommended passing, with four milestones to come back.", "data": {"kind": "scorecard", "company": {"name": "Kinesa Health", "line": "A pre-revenue medtech start-up", "body": "Its handheld device measures the force, motion and angle of soft-tissue therapy, and shows clinicians a patient’s progress on a dashboard.", "thesis": "Patients stop therapy because they can’t see their progress. Measurement keeps them in care.", "note": "Company name changed for confidentiality", "bet": ["Measure every therapy session", "Patients see their progress", "They stay in care"]}, "ask": "The ask: a $1.4M note at a $4.0M cap", "rows": [{"q": "How big is the market?", "they": "$17.8B", "we": "$820M", "tv": 17800, "wv": 820, "verdict": "Overstated", "viz": {"kind": "shrink", "from": {"label": "Pitched", "value": 17800, "show": "$17.8B"}, "to": {"label": "Rebuilt bottom-up", "value": 820, "show": "$820M"}, "note": "The market they pitched holds about 22 of the one we found"}}, {"q": "What is the business model?", "they": "Software-led", "we": "6.4% of revenue", "tv": 100, "wv": 6.4, "verdict": "Does not hold", "viz": {"kind": "drain", "label": "Software share of 2027 revenue", "from": "Pitched as a software business", "to": "6.4%", "v": 6.4}}, {"q": "Does it solve a real problem?", "they": "The main reason", "we": "Third of three", "tv": 100, "wv": 33, "verdict": "Does not hold", "viz": {"kind": "rerank", "items": [{"label": "Not seeing progress", "v": 44, "hit": true}, {"label": "Affordability", "v": 100}, {"label": "Scheduling", "v": 74}], "note": "The device only addresses the third reason"}}, {"q": "Do the unit economics work?", "they": "36-month device", "we": "60.7-month payback", "tv": 36, "wv": 60.7, "verdict": "Does not hold", "worse": true, "viz": {"kind": "overrun", "limit": 36, "value": 60.7, "max": 66, "limitLabel": "Device life, 36 months", "show": "60.7-month payback"}}, {"q": "Will customers pay?", "they": "5 trial sites", "we": "0 paying", "tv": 5, "wv": 0, "verdict": "Unproven", "viz": {"kind": "seats", "n": 5, "label": "Clinical trial sites lined up", "end": "0 paying customers"}}], "verdict": "Pass", "sub": "On the $1.4M note, with four milestones that would bring us back"}} },
          { t: 'p', text: 'We recommended that Elevate pass on this round. The team and technology are strong. The issue is timing, because the money would fund sales and manufacturing before any customer has paid. We did not stop at the pass. I proposed a new go-to-market pathway and helped define four milestones that would make Kinesa investable.' },
        ],
      },
      {
        label: 'The company',
        heading: 'What Kinesa Health does',
        blocks: [
          { t: 'p', text: 'Kinesa Health is a pre-revenue medical device company. Its handheld device measures the force, motion, angle and stroke of soft-tissue therapy. Each session is saved in the cloud, and clinicians see reports and dashboards. The company has five clinical trial sites confirmed.' },
          { t: 'solution', steps: [
            { title: 'Treat', body: 'The therapist uses the handheld device during treatment.' },
            { title: 'Measure', body: 'The system captures force, motion, angle, area and stroke pattern.' },
            { title: 'Record', body: 'Each session is stored in the cloud with patient and treatment history.' },
            { title: 'Learn', body: 'Clinician reports, dashboards and future AI models use the data.' },
          ], shots: [
            { src: img('sol-use.webp'), caption: 'Device in clinical use' },
            { src: img('sol-kit.webp'), caption: 'Production kit' },
            { src: img('sol-live.webp'), caption: 'Live force data' },
            { src: img('sol-dash.webp'), caption: 'Enterprise dashboard' },
          ], read: 'A capability no EMR or manual technique offers today.' },
        ],
      },
      {
        label: 'The pitch',
        heading: 'The founders’ case for investment',
        blocks: [
          { t: 'p', text: 'The pitch rested on three claims.' },
          { t: 'list', items: [
            'Patients stop therapy because they can’t see their progress, and measurement keeps them in care. The company cited a 35% dropout rate and $1,680 of lost revenue per patient.',
            'Clinics will pay for the platform every year, making it a software business.',
            'The market is worth $17.8B.',
          ] },
        ],
      },
      {
        label: 'Approach',
        heading: 'How I approached the diligence',
        blocks: [
          { t: 'p', text: 'I set out to test each claim against primary research and the company’s own financial model. I owned three workstreams. Ansaf led the product assessment and Ayush led the financial analysis.' },
          { t: 'points', items: [
            { title: 'Customer research', body: 'Our team ran 12 clinician interviews to test why patients actually stop care.' },
            { title: 'Market sizing', body: 'I replaced the top-down market figure with a bottom-up build from US practitioner counts.' },
            { title: 'Unit economics', body: 'I rebuilt customer acquisition cost and payback from the company’s own sales and marketing plan.' },
            { title: 'Go-to-market', body: 'I pressure-tested the sales plan and looked for the segment most likely to prove willingness to pay.' },
          ] },
        ],
      },
      {
        label: 'Findings',
        heading: 'What the diligence found',
        blocks: [
          { t: 'verdicts', items: [
            { claim: 'Measurement reduces dropout', finding: 'Affordability and scheduling were the main reasons patients stopped. Not seeing progress came third. The device only addresses that third reason, so its share of the 35% is unknown and may be small.', verdict: 'Does not hold', tone: 'no' },
            { claim: 'It is a software business', finding: 'Only 25% of first-year revenue per site recurs. Software is 6.4% of the 2027 plan. It is a device business with a software layer.', verdict: 'Does not hold', tone: 'no' },
            { claim: 'The market is $17.8B', finding: 'My bottom-up build puts the TAM at about $820M, with a $598M SAM and $212M SOM.', verdict: 'Overstated', tone: 'mixed' },
            { claim: 'The product stands out', finding: 'No competitor records treatment as structured data. The sensors can be copied, though, and the data and workflow moat is not yet proven.', verdict: 'Partly holds', tone: 'mixed' },
          ] },
          { t: 'reasons', stats: [
            { label: 'Company claim', value: '35%', line: 'of patients drop out of care' },
            { label: 'Revenue at risk', value: '$1,680', line: 'per patient who stops' },
          ], title: 'Why patients actually stop, ranked by how often each reason came up in 12 clinician interviews', bars: [
            { label: 'Affordability', value: 100 },
            { label: 'Scheduling', value: 74 },
            { label: 'No visible progress', value: 44, note: 'The device reaches only this' },
          ], read: 'The company’s case is a subset of a subset. The share of the 35% that measurement can fix is unknown and may be small.' },
        ],
      },
      {
        label: 'Market sizing',
        heading: 'A real market, but a niche one',
        blocks: [
          { t: 'p', text: 'I built the market from 246,076 addressable physical therapists, chiropractors and athletic trainers at $3,333 a year each, for an $820M TAM. Excluding solo and small practices that do not fit an enterprise sales motion left a $598M SAM. Applying the share of each segment that fits the ideal customer profile gave a $212M SOM, reachable in three years.' },
          { t: 'chapter', c: {"static": true, "tone": "elevate", "title": "The pitch against the market, drawn to scale", "steps": ["x"], "summary": "Each square is drawn to scale. Management’s $17.8B claim dwarfs the $820M total market I rebuilt, the $598M serviceable market and the $212M in reach within three years.", "data": {"kind": "squares", "ratio": "About 22 times smaller", "claim": {"label": "Management’s claim", "value": 17800, "show": "$17.8B"}, "ours": [{"label": "TAM, bottom-up", "value": 820, "show": "$820M"}, {"label": "SAM", "value": 598, "show": "$598M"}, {"label": "SOM", "value": 212, "show": "$212M"}]}} },
        ],
      },
      {
        label: 'Unit economics',
        heading: 'Acquisition costs outgrow the installed base',
        blocks: [
          { t: 'p', text: 'Using the company’s own figures, I found customer acquisition cost rises from $4,217 per site in 2027 to $14,058 in 2030. Recurring gross-profit payback stretches to 60.7 months on a device designed to last 36. The 2027 plan also needs about 150 new sites with less than one full-time salesperson, far above typical medtech sales productivity.' },
          { t: 'chapter', c: {"static": true, "tone": "elevate", "title": "Cost to win a new site", "steps": ["I rebuilt acquisition cost from the company’s own sales and marketing plan. In 2027 a new site costs **$4,217**.", "By 2028 it more than doubles to **$8,835**.", "In 2029 it reaches **$11,084**.", "By 2030 each new site costs **$14,058**, more than three times the 2027 figure."], "summary": "Acquisition cost per new site rises from $4,217 in 2027 to $8,835, $11,084 and $14,058 in 2030.", "data": {"kind": "line", "unit": "$", "max": 16000, "points": [{"label": "2027", "value": 4217, "show": "$4,217"}, {"label": "2028", "value": 8835, "show": "$8,835"}, {"label": "2029", "value": 11084, "show": "$11,084"}, {"label": "2030", "value": 14058, "show": "$14,058"}]}} },
          { t: 'chapter', c: {"static": true, "tone": "elevate", "title": "Payback against device life", "steps": ["A device is built to last **36 months**. Payback has to land inside that line.", "At 2030 acquisition costs, a site only reaches the line at month 36 and still owes money.", "Payback runs to **60.7 months**, two years past the device’s life."], "summary": "Payback in 2030 runs 60.7 months against a 36-month device life.", "data": {"kind": "threshold", "limit": {"label": "device life", "value": 36, "show": "36 mo"}, "bar": {"label": "Months to earn back the cost of a new site, 2030", "value": 60.7, "show": "60.7 mo"}, "max": 66, "overLabel": "24.7 months past the device’s life"}} },
          { t: 'chapter', c: {"static": true, "tone": "elevate", "title": "The sales plan behind it", "steps": ["A typical medtech rep closes about **3 sites a month**.", "The 2027 plan needs around 150 new sites with less than one full-time salesperson.", "That means **13.6 closes per rep a month**, more than four times the norm."], "summary": "The plan needs 13.6 closes per rep a month against a medtech norm of about 3.", "data": {"kind": "threshold", "limit": {"label": "typical rep", "value": 3, "show": "3"}, "bar": {"label": "Sites each rep must close a month", "value": 13.6, "show": "13.6"}, "max": 15, "overLabel": "More than four times the norm"}} },
        ],
      },
      {
        label: 'Recommendation',
        heading: 'Why we recommended passing',
        blocks: [
          { t: 'tiles', items: [
            { label: 'Their ask', value: '$1.4M', line: 'Convertible note' },
            { label: 'Pre-money cap', value: '$4.0M', line: '6% interest, 20% discount' },
            { label: 'Already circled', value: '$600K+', line: 'Reported by the company' },
            { label: 'Our decision', value: 'Pass', line: 'And stay close', pick: true },
          ] },
          { t: 'points', items: [
            { title: 'Demand', body: 'The main reasons patients stop are outside what the device can change.' },
            { title: 'Evidence', body: 'There are no paying customers yet. The pilot covered two sites and four clinicians.' },
            { title: 'Economics', body: 'Payback takes 60.7 months on a product that lasts 36.' },
            { title: 'Timing', body: 'The round funds scale before demand is proven.' },
          ] },

        ],
      },
      {
        label: 'Investable case',
        heading: 'What would make Kinesa investable',
        blocks: [
          { t: 'p', text: 'A pass is only useful if it shows the founders a path forward. Kinesa is a good company aimed at the wrong first buyer, so I focused on where it could win.' },
          { t: 'points', items: [
            { title: 'A niche worth leading', body: 'A $598M SAM is too small to draw large medtech players. That gives Kinesa room to become the category leader in treatment measurement.' },
            { title: 'A new go-to-market pathway', body: 'I proposed starting with college and professional sports, where return-to-play data carries clear economic value, budgets are institutional and insurance is less central. Wins there become reference accounts for expansion into enterprise physical therapy and multi-site chiropractic.' },
            { title: 'Clear milestones', body: 'One signed enterprise contract with a named budget owner, Phase III results from 100+ patients, ten paying sites with payback under 18 months, and repeat orders from existing customers.' },
          ] },
          { t: 'p', text: 'We also gave the committee a smaller option. Elevate could invest $250K ring-fenced to the clinical trial, with a right of first refusal on the next round and a board observer seat.' },
          { t: 'milestones', items: [
            { when: 'Q1 2027', title: 'A buyer pays', body: 'One signed enterprise agreement and purchase order, with a named budget owner.' },
            { when: 'Q2 2027', title: 'The mechanism works', body: 'Phase III shows device patients finish care more often, across 100+ patients.' },
            { when: 'Q2 2027', title: 'The price clears CAC', body: 'Ten paying sites with payback under 18 months.' },
            { when: 'Q3 2027', title: 'Demand repeats', body: 'Larger and repeat orders from commercial chains.' },
          ], end: { title: 'Investable', line: 'On an enterprise-tools thesis' } },
        ],
      },
      {
        label: 'Reflection',
        heading: 'What I learned',
        blocks: [
          { t: 'p', text: 'Nothing replaces talking to customers. Our clinician interviews gave us a fuller picture than any market report, revealing why patients actually stop care and how little of that a device could change. It also showed me why staying close to customers is one of the strongest advantages a founder can build.' },
          { t: 'p', text: 'Our memo won the Elevate Ventures Competition.' },
          { t: 'h3', text: 'Team' },
          { t: 'list', items: ['Ansaf Raza, Product assessment', 'Ayush Mishra, Finance'] },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ The New York Times */
  {
    slug: 'nyt',
    lead: 'nyt',
    name: 'The New York Times',
    teaser: 'Structuring institutional knowledge for AI-enabled workflows',
    title: 'Improving AI workflows with better context',
    dek: 'At The New York Times, I built the Context Kit, a version-controlled knowledge layer that grounds the news app’s Products and Platforms team’s AI tools in attributed source content. I led it end to end, from discovery with 8 stakeholders to the AI-enabled workflows built on top, cutting workflow setup time by 50%.',
    hero: '/assets/cases/nyt/cover.webp',
    heroCaption: 'The New York Times',
    meta: [
      { label: 'Role', value: ['AI Strategist, Products & Platforms'] },
      { label: 'Focus', value: ['Context engineering', 'Product discovery', 'AI enablement', 'Workflow design'] },
      { label: 'Methods', value: ['RAG', 'Context engineering', 'LLM evaluation', 'Stakeholder discovery'] },
      { label: 'Year', value: ['2026'] },
    ],
    sections: [
      {
        label: 'The challenge',
        heading: 'AI is only as useful as the context it gets',
        blocks: [
          { t: 'p', text: 'A recurring challenge with AI-assisted work is getting the right information, in the right structure, at the right time. Before an AI tool can meaningfully support a task, people may need to:' },
          { t: 'list', items: ['locate relevant background information', 'determine which sources are current', 'explain terminology and constraints', 'provide project history and previous decisions', 'reintroduce the same context in every new session'] },
          { t: 'p', text: 'This creates friction before the actual work even begins, and it caps the return on every AI tool a team adopts.' },
          { t: 'p', text: 'That led to the question behind my project. What if important organisational context could be structured once and reused across multiple AI workflows?' },
        ],
      },
      {
        label: 'Discovery',
        heading: 'Understanding how context flows',
        blocks: [
          { t: 'p', text: 'I started with product discovery. I ran 1:1 interviews with 8 stakeholders across product, engineering, design and business to learn how they created, found, shared and maintained information. Three themes came up consistently, and they shaped the structure of the Context Kit.' },
          { t: 'points', items: [
            { title: 'Context was scattered and easily lost', body: 'Information was distributed across multiple places. Teams knew the context existed, but finding the right source took time, and decisions and the rationale behind them were hard to retrieve later.' },
            { title: 'Not all context changes at the same pace', body: 'Terminology, team standards and core goals stay relatively stable. Project status, decisions and dependencies change much more often.' },
            { title: 'Different roles worked across different tools', body: 'Any solution had to support existing ways of working rather than introduce another system people had to manage.' },
          ] },
          { t: 'img', src: img('process.png'), caption: 'My development process' },
        ],
      },
      {
        label: 'Design',
        heading: 'Designing the Context Kit',
        blocks: [
          { t: 'p', text: 'I designed the Context Kit as a curated set of Markdown files stored in GitHub. GitHub gives the team version control and shared access, and Markdown is easy for AI to read and uses fewer tokens.' },
          { t: 'p', text: 'The kit has two layers. The stable layer holds knowledge the team relies on again and again, like the glossary, standards, constraints and stakeholders. The project layer holds what changes as work moves forward, like the brief, decisions, status and blockers. Separating them keeps the kit easier to maintain. It also tells the AI which information is settled and which is expected to change.' },
          { t: 'img', src: img('anatomy.png'), caption: 'Anatomy of a Context Kit' },
          { t: 'p', text: 'The project layer stays current through MCP connections to the tools the team already uses, including Glean, Jira, Slack and Braintrust.' },
        ],
      },
      {
        label: 'Workflows',
        heading: 'Turning context into everyday workflows',
        blocks: [
          { t: 'p', text: 'A knowledge base only creates value if people use it in everyday work. From my research and workflow mapping, I picked the recurring tasks the team spent the most time on and built an AI-enabled workflow for each, all drawing on the same Context Kit.' },
          { t: 'points', items: [
            { title: 'Product brief creation', body: 'Turns early project discussions into structured briefs, bringing relevant existing context into the draft.' },
            { title: 'PRD drafting', body: 'Expands an approved brief into a product requirements document, grounded in the team’s goals, users and technical constraints.' },
            { title: 'Spike write-ups', body: 'Frames a technical spike around its open question, the options and the findings, so the team can decide quickly.' },
            { title: 'Test case creation', body: 'Uses existing product information to structure test scenarios grounded in real requirements.' },
            { title: 'Project synthesis', body: 'Turns distributed project context into a concise, stakeholder-ready view of current work.' },
          ] },
          { t: 'img', src: img('skills.png'), caption: 'The AI-enabled workflows built on the Context Kit' },
          { t: 'p', text: 'The kit is only useful if it stays current, which is why the adjustment workflow runs alongside the others.' },
        ],
      },
      {
        label: 'Guardrails',
        heading: 'Building trust into the kit',
        blocks: [
          { t: 'p', text: 'AI tools would read the kit and act on it, so every file had to be accurate and approved. I built guardrails into how the kit is written, changed and used.' },
          { t: 'points', items: [
            { title: 'People approve what goes in', body: 'Nothing entered the kit until the person who shared it had seen it. Anything they called off the record stayed out.' },
            { title: 'Link to sources, don’t copy them', body: 'The kit points to the team’s systems of record instead of reproducing them, which keeps one source of truth.' },
            { title: 'Constraints written down', body: 'A constraints file records non-negotiable technical limits, editorial boundaries and deprecated systems, so AI outputs respect them from the first prompt.' },
            { title: 'Every change is reviewed', body: 'Updates go through pull requests on GitHub. The team can see what changed, when and why.' },
            { title: 'Drafts, not decisions', body: 'The workflows produce drafts. A person is always the first reviewer of anything built with AI, and decision records keep what was rejected and why.' },
          ] },
        ],
      },
      {
        label: 'Evaluation',
        heading: 'How I tested whether it worked',
        blocks: [
          { t: 'points', items: [
            { title: 'Start where documentation is strongest', body: 'I piloted with one team that had mature documentation and clear systems of record. That made it a fair test before expanding to other teams.' },
            { title: 'Fact-check with the team', body: 'Team members reviewed the stable layer to cross-check it and remove inaccuracies before any workflow drew on it.' },
            { title: 'Test on real work', body: 'Engineers, an engineering manager and senior stakeholders used the kit on real tasks, like drafting a spec, checking a pull request against constraints and running a status report.' },
            { title: 'Measure against a baseline', body: 'I recorded time saved against their usual process, then adjusted which files the kit included based on their feedback.' },
          ] },
        ],
      },
      {
        label: 'Results',
        heading: 'Testing it with the team',
        blocks: [
          { t: 'stats', items: [
            { value: '50%', label: 'Less time spent gathering context for AI setup' },
            { value: '8', label: 'Stakeholders interviewed in discovery' },
            { value: '6', label: 'AI-enabled workflows built on the kit' },
          ] },
          { t: 'p', text: 'I tested the Context Kit in hands-on pilots with subject-matter experts, engineers and a senior stakeholder, validating both the knowledge structure and the workflows end to end. Early feedback was positive. Testers reached usable outputs faster than with their usual process, cutting the time needed to gather the right context by about 50%.' },
          { t: 'img', src: img('team.jpg'), caption: 'With the team on my presentation day' },
        ],
      },
      {
        label: 'Next steps',
        heading: 'Where the Context Kit goes next',
        blocks: [
          { t: 'points', items: [
            { title: 'Replicate across teams', body: 'Adapt the structure for other teams in New AI Products and Platforms.' },
            { title: 'Strengthen documentation practices', body: 'Use consistent naming, metadata, ownership and source-of-truth rules so the kit stays current and authoritative.' },
            { title: 'Build more workflows', body: 'Keep developing AI-enabled workflows that use the kit for recurring work and new use cases.' },
          ] },
        ],
      },
      {
        label: 'Reflection',
        heading: 'What I learned',
        blocks: [
          { t: 'h3', text: 'Structure institutional knowledge before scaling AI' },
          { t: 'p', text: 'Clear information architecture gives AI systems a reliable foundation to work from. When knowledge is structured, current and reusable, AI workflows become easier to scale, easier for teams to adopt and more likely to deliver consistent value.' },
        ],
      },
    ],
  },
];

/* resolve file names to local paths, and GIFs to looping videos */
const local = (slug: string, f: string) => `/assets/cases/${slug}/${f.replace(/^@/, '').replace(/\.\w+$/, '')}`;
for (const c of cases) {
  if (c.hero.startsWith('@')) c.hero = local(c.slug, c.hero) + '.webp';
  for (const s of c.sections) s.blocks = s.blocks.map(b => {
    if (b.t === 'solution') return { ...b, shots: b.shots.map(x => (x.src.startsWith('@') ? { ...x, src: local(c.slug, x.src) + '.webp' } : x)) };
    if (b.t !== 'img' || !b.src.startsWith('@')) return b;
    const base = local(c.slug, b.src);
    return b.src.endsWith('.gif') ? { t: 'loop', src: base + '.mp4', poster: base + '.webp', caption: b.caption, alt: b.alt } : { ...b, src: base + '.webp' };
  });
}

export const caseBySlug = (s: string) => cases.find(c => c.slug === s);
