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
  | { t: 'img'; src: string; caption?: string; tall?: boolean }
  | { t: 'video'; src: string; poster?: string; caption?: string }
  | { t: 'loop'; src: string; poster: string; caption?: string }
  | { t: 'stats'; items: { value: string; label: string }[] };

export type Section = { label: string; heading: string; blocks: Block[] };

export type CaseStudy = {
  slug: string;
  name: string;
  title: string;
  hero: string;
  heroCaption?: string;
  badge?: string;
  link?: { label: string; href: string };
  meta: { label: string; value: string[] }[];
  sections: Section[];
};

export const cases: CaseStudy[] = [
  /* ------------------------------------------------------------------ Jesa AI */
  {
    slug: 'jesa-ai',
    name: 'Jesa AI',
    title: 'Turning dense MBA coursework into personalised, adaptive learning',
    hero: img('cover.png'),
    badge: 'Winner, Kelley AI PM Hackathon 2025',
    meta: [
      { label: 'Industry', value: ['EduTech, AI'] },
      { label: 'Deliverables', value: ['Product strategy', 'Design and launch'] },
      { label: 'Year', value: ['2025'] },
    ],
    sections: [
      {
        label: 'Overview',
        heading: 'An AI study copilot that helps MBA students learn, not just skim.',
        blocks: [
          { t: 'p', text: 'Jesa AI is an AI-powered study copilot designed to help MBA students move beyond AI-generated summaries toward deeper understanding and long-term knowledge retention. Built during the Kelley AI PM Hackathon, Jesa transforms uploaded course materials into personalised quizzes, adaptive flashcards and multilingual video explainers that adapt to each student’s learning progress in real time.' },
        ],
      },
      {
        label: 'Problem',
        heading: 'Summarisation isn’t the same as learning.',
        blocks: [
          { t: 'p', text: 'MBA students are expected to absorb large volumes of complex information while balancing recruiting, networking, leadership responsibilities and coursework. As these demands increase, many turn to AI tools to summarise readings, lecture notes and case studies simply to keep up.' },
          { t: 'p', text: 'While AI helps students consume information faster, it rarely helps them understand, retain or apply that knowledge. Students often finish reading a summary without knowing whether they’ve truly mastered the underlying concepts. We framed this as a knowledge assimilation problem, and that’s the challenge we set out to solve with Jesa AI.' },
          { t: 'img', src: img('xeZJSKuHp7K6Ks7jxGpPaxn5dI.png') },
        ],
      },
      {
        label: 'Research',
        heading: 'Ten student interviews revealed three recurring pain points.',
        blocks: [
          { t: 'p', text: 'To validate whether this problem extended beyond our own experience, I conducted ten semi-structured interviews with Kelley MBA students.' },
          { t: 'list', items: [
            'Dense course materials that lacked adaptive explanations for different levels of prior knowledge.',
            'Technical concepts that were particularly challenging for career-switchers and international students, who often needed additional context beyond lectures and readings.',
            'A fragmented learning experience, with students switching between multiple AI tools for summaries, flashcards, quizzes and video explanations instead of having one study workflow.',
          ] },
          { t: 'img', src: img('ZckLmi9mc6dSj8Z8Y3JIBnVlVZs.png') },
          { t: 'p', text: 'We also benchmarked existing solutions such as ChatGPT, NotebookLM and Quizlet. Each excelled at specific tasks. None combined grounded content generation, adaptive learning and multimodal study formats within a single workflow built around a student’s own course materials.' },
        ],
      },
      {
        label: 'Solution',
        heading: 'Upload your slides, pick a level and a language, and Jesa handles the rest.',
        blocks: [
          { t: 'p', text: 'Jesa AI ingests any course document (PDF, DOCX, PPTX) and transforms it into a complete, adaptive learning system.' },
          { t: 'video', src: '/assets/cases/jesa-ai/demo.mp4', poster: '/assets/cases/jesa-ai/demo.webp', caption: 'Demo video of Jesa AI' },
          { t: 'p', text: 'The adaptive difficulty engine uses Item Response Theory (IRT) via scikit-learn to continuously calibrate quiz difficulty based on each student’s performance. The Retrieval-Augmented Generation (RAG) framework ensures the AI only cites content from the student’s own uploaded document. This removes the hallucination risk that makes general-purpose tools like ChatGPT a poor fit here.' },
        ],
      },
      {
        label: 'Product and AI architecture',
        heading: 'I wrote the PRD and defined the end-to-end system in five layers.',
        blocks: [
          { t: 'p', text: 'I led the product strategy, authored the PRD and defined the end-to-end AI system architecture to align technical implementation with the product vision.' },
          { t: 'list', items: ['Document ingestion', 'Content preprocessing', 'AI generation', 'Post-processing and validation', 'User experience'] },
          { t: 'img', src: img('Rw7uRa7XhgIhqZkM5OXWjelGhNM.png'), caption: 'AI system architecture of Jesa AI', tall: true },
          { t: 'points', items: [
            { title: 'Grounding responses with RAG', body: 'Every AI-generated output is grounded in the student’s uploaded course materials. This significantly reduced hallucinations and made explanations, quizzes and flashcards traceable to source content.' },
            { title: 'Adaptive learning', body: 'Instead of presenting identical questions to every student, Jesa adjusts quiz difficulty using IRT. As students show mastery, questions get harder. When they struggle, Jesa adds reinforcement.' },
          ] },
        ],
      },
      {
        label: 'Metrics',
        heading: 'The success metrics we designed for.',
        blocks: [{ t: 'img', src: img('uFdKz9gGhD5n998J6AibJVzsc.png') }],
      },
      {
        label: 'Reflection',
        heading: 'What building Jesa taught me about AI product strategy.',
        blocks: [
          { t: 'p', text: 'Winning the Kelley AI PM Hackathon validated the approach, from how we researched the problem to how we designed the solution. Beyond the win, building Jesa sharpened how I think about AI product strategy in every project since.' },
          { t: 'points', items: [
            { title: 'Responsible AI is a product decision.', body: 'Privacy-first design, hallucination prevention through RAG and FERPA compliance were built into the architecture from day one.' },
            { title: 'Narrow scope creates better products.', body: 'Rather than trying to reinvent studying, we focused on one critical moment, helping students move from passive reading to active learning. That focus let us address a clear user need within the constraints of a hackathon.' },
            { title: 'Product strategy is trade-off management.', body: 'We chose GPT-4 for answer quality despite higher costs, capped video generation to control compute expenses, and prioritised grounded responses over unrestricted generation to maximise user trust.' },
          ] },
          { t: 'h3', text: 'Team' },
          { t: 'list', items: ['Samuel Oduba, Software Engineer', 'Jefferson Aryettey, Financial Analyst'] },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ DigiLink */
  {
    slug: 'digilink',
    name: 'DigiLink',
    title: 'Driving digital transformation in Edo State through design thinking',
    hero: img('ArNqIlh4WesAj1mxqLbSNz6L6lk.jpg'),
    heroCaption: 'Usability testing results from the design sprint user research',
    meta: [
      { label: 'Industry', value: ['Government, civic tech'] },
      { label: 'Deliverables', value: ['Design thinking facilitation', 'Playbook development', 'User research'] },
      { label: 'Year', value: ['2024'] },
    ],
    sections: [
      {
        label: 'Overview',
        heading: 'True transformation in governance takes more than technology.',
        blocks: [
          { t: 'p', text: 'With one of Nigeria’s youngest populations and over 70% internet penetration, Edo State had strong digital potential. Real change in governance demands a shift in how public services are designed, delivered and experienced.' },
          { t: 'p', text: 'The DigiLink project was launched to embed user-centred design into the heart of government operations, transforming how problems are approached and how citizens are served.' },
        ],
      },
      {
        label: 'My role',
        heading: 'Service Design Consultant, working inside public sector workflows.',
        blocks: [
          { t: 'p', text: 'I worked with a multidisciplinary team to integrate design thinking into public sector workflows. I facilitated collaborative design sprints with civil servants across various agencies, led field research on critical state programmes, and co-developed the Edo State Design Sprint Playbook. The playbook is a practical guide that helps civil servants sustain design-led problem-solving long after our engagement.' },
          { t: 'img', src: img('bpkH2gkB9iXPP5haW4BiBvIM.jpeg'), caption: 'Edo State Government officials carrying out problem identification during design sprints' },
        ],
      },
      {
        label: 'Challenge',
        heading: 'Getting stakeholder buy-in.',
        blocks: [
          { t: 'p', text: 'Public services in Edo State were often designed and implemented from the top down, leading to inefficiencies, low adoption and fragmented citizen experiences. Many digital initiatives failed to resonate because they weren’t built with the end user in mind.' },
          { t: 'p', text: 'At the same time, there was deep scepticism toward new methods like design thinking. Most civil servants had never taken part in a design sprint, and some saw it as “too techie” or irrelevant to their work. Getting buy-in meant reintroducing design as a practical tool for solving real, everyday problems.' },
          { t: 'img', src: img('W8aJLhdD4ZLzoK59jfOGVNhF0C4.webp'), caption: 'Civil servants working through problem identification' },
        ],
      },
      {
        label: 'Approach',
        heading: 'Reframing design in government.',
        blocks: [
          { t: 'p', text: 'Our first sprint, especially Day 1, became a powerful turning point. Every detail, from the way sessions were facilitated to the co-creation exercises, was crafted to build confidence, foster collaboration and show how this approach could enhance existing workflows.' },
          { t: 'p', text: 'We began with team bonding exercises that helped break silos, then moved into collaborative problem-definition workshops. One highlight was a playful naming game where participants chose titles like “Chief Pixel Pusher” and “Idea Activator”. These lighthearted moments sparked energy and made the process feel approachable.' },
          { t: 'p', text: 'By Day 2, mindsets had shifted. Civil servants who once viewed design as “extra” now saw it as essential. They moved from passive participants to active problem solvers.' },
          { t: 'img', src: img('BDbxlSMK2GOuorHGA4HpIbA0BDs.webp'), caption: 'Edo State Government officials carrying out user research during a design sprint' },
        ],
      },
      {
        label: 'Edo Residency ID',
        heading: 'A user-centred rollout of a state-wide resident identity system.',
        blocks: [
          { t: 'p', text: 'One of the most impactful applications of our approach was the Edo Residency ID programme. I co-led the user research effort alongside civil servants, running field interviews and usability tests with parents, traders, students and public workers.' },
          { t: 'p', text: 'Their feedback shaped the product at every level. We rewrote the onboarding flow to match how people naturally moved through registration, and simplified the language for every literacy level. Many residents didn’t understand why the ID mattered, so we reworked the value proposition to show its everyday benefits.' },
          { t: 'img', src: img('ekvuDM6NccSYEDTMrARvKVg09R4.webp'), caption: 'Government officials who took part in the Residency ID design sprint' },
        ],
      },
      {
        label: 'Result',
        heading: 'A tangible culture shift across government teams.',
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
    name: 'Selar Onboarding',
    title: 'Reimagining an erroneous onboarding experience',
    hero: img('UXxfZ43CKsJFJqjolDha8Lji4xk.png'),
    heroCaption: 'Selar’s new registration page',
    meta: [
      { label: 'Industry', value: ['Creator economy'] },
      { label: 'Deliverables', value: ['Product design'] },
      { label: 'Year', value: ['2024'] },
    ],
    sections: [
      {
        label: 'Overview',
        heading: 'Empowering over 200,000 African creators.',
        blocks: [
          { t: 'p', text: 'Selar is an e-commerce platform enabling African creators to sell digital products and services globally. With a footprint in over 15 African countries and a user base of 1 million, Selar has helped over 200,000 creators launch and profit from their knowledge.' },
        ],
      },
      {
        label: 'Problem',
        heading: 'A one-size-fits-all onboarding was driving users away.',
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
          { t: 'p', text: 'To design a solution that truly served our users, I first needed to understand who they are, why they use Selar and how they interact with the platform.' },
          { t: 'points', items: [
            { title: 'Creators', body: 'The backbone of Selar. They showcase and sell digital products and services, upload their offerings and manage their storefront.' },
            { title: 'Affiliates', body: 'Marketers who promote creators’ products. Their goal is to drive sales and earn commissions.' },
            { title: 'Customers', body: 'The end users who browse, buy and consume the digital offerings creators provide.' },
          ] },
        ],
      },
      {
        label: 'Touchpoints',
        heading: 'Identifying the moments that matter.',
        blocks: [
          { t: 'p', text: 'With a clearer picture of our users, I looked across the platform to find the key touchpoints where they interact with Selar, and how to optimise each for conversion and experience.' },
          { t: 'list', items: ['Chat widget', 'Onboarding page', 'Profile dashboard'] },
          { t: 'img', src: img('9ycVKqHLuC0Lo2ZcVm528kJKI.png'), caption: 'Key user touchpoints' },
        ],
      },
      {
        label: 'Solution',
        heading: 'The sweet feeling of being included.',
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
        heading: 'Optimising the chat widget for each journey.',
        blocks: [
          { t: 'p', text: 'Selar’s chat widget runs on a third-party platform, Crisp, which limited customisation. I focused on optimising the experience across the places the widget appears.' },
          { t: 'list', items: ['Dashboard', 'Receipt', 'Landing page', 'Storefront'] },
          { t: 'p', text: 'I then mapped typical user journeys for each area, considering the context in which users would reach for help.' },
          { t: 'img', src: img('14zatTiA0TpoA0PRotrK5qoKVs0.png'), caption: 'User journey map of the chat widget' },
          { t: 'p', text: 'The maps showed that the same how-to guides and contact buttons everywhere wasn’t working. I partnered with Romoke, Selar’s Head of Customer Service, to analyse user feedback and pinpoint common questions for each journey. With that data, I tailored the widget’s content to each persona and location.' },
          { t: 'img', src: img('j47Ux1FYWY7xKwd9aQYCrj1ABo.png'), caption: 'The new chat widget for receipts, landing pages and storefronts' },
        ],
      },
      {
        label: 'Result',
        heading: 'Growth in revenue and engagement by the end of 2024.',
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
    name: 'Jobified',
    title: 'Crafting a safe haven for hiring talent in Africa',
    hero: img('W5JV8GYb6Ec0FazQOUi7KMG0pmQ.png'),
    heroCaption: 'Jobified home page',
    meta: [
      { label: 'Industry', value: ['HR, SaaS'] },
      { label: 'Deliverables', value: ['Product design and strategy'] },
      { label: 'Year', value: ['2024'] },
      { label: 'Recognition', value: ['Top 10 of 200+ teams'] },
    ],
    sections: [
      {
        label: 'Overview',
        heading: 'One tool to identify, screen, assess and vet talent.',
        blocks: [
          { t: 'p', text: 'African businesses hiring remotely faced identity fraud among applicants, recruitment scams and a fragmented process that needed separate tools for verification, screening and assessment. Jobified is a SaaS platform that lets verified companies do all of this in one place, creating a secure environment for employers and job seekers.' },
        ],
      },
      {
        label: 'My role',
        heading: 'Designer and team lead, from discovery to prototype.',
        blocks: [
          { t: 'p', text: 'Jobified was born at a hackathon focused on using identity verification tools to build impactful solutions. My team proposed a long-term answer to the growing problem of identity fraud in remote hiring.' },
          { t: 'p', text: 'I designed the product with Ibrahim Salami, the other designer on the team, from discovery to prototype. I also managed the team, prioritised features, set internal deadlines and tracked progress.' },
          { t: 'img', src: img('Zghh123vkk0el94A61hvHiTMI.gif'), caption: 'Jobified create-assessment flow' },
        ],
      },
      {
        label: 'Research',
        heading: 'Existing tools solved one problem each.',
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
        heading: 'An all-in-one MVP built around trust.',
        blocks: [
          { t: 'p', text: 'Our findings validated an all-in-one platform where verified businesses can identify talent and screen and assess skills in one place. The MVP included the features that carry the value proposition.' },
          { t: 'list', items: ['Streamlined onboarding and verification', 'A monitored assessment system', 'Dashboards with data-driven insights', 'An intuitive assessment creation tool'] },
          { t: 'img', src: img('R9kNUKDRrDJWhrpAFbFD0ZBGtSc.png'), caption: 'User flow for businesses' },
          { t: 'h3', text: 'The applicant side' },
          { t: 'p', text: 'We designed for applicants going through verification and assessment too. Microcopy did a lot of work here. Clear, concise instructions and easy CTAs helped the experience feel trustworthy.' },
          { t: 'img', src: img('l6PwqzMHllpg1KcaByZBMZZlc.png') },
        ],
      },
      {
        label: 'Business view',
        heading: 'The business view.',
        blocks: [
          { t: 'img', src: img('mqxdxdh7XiDu9adxO5BpVE5lKY.png') },
          { t: 'points', items: [
            { title: 'Get started in under 3 minutes', body: 'Businesses add their details and verify their company email to begin.' },
            { title: 'Verified businesses only', body: 'An extra layer of verification confirms every business is legitimate, which removes recruitment fraud for job seekers.' },
          ] },
          { t: 'img', src: img('K8BNEIbFKQDeutDlRaXW4ed1G4.gif') },
          { t: 'img', src: img('I8uTBMdF19S3S7S5lE2LtANULT0.png') },
          { t: 'points', items: [
            { title: 'Applicant verification setup', body: 'Businesses upload their applicant list and Jobified sends each person a time-bound verification link.' },
            { title: 'Screening out unverified applicants', body: 'Once applicants verify, businesses shortlist the verified ones and invite them to a skills assessment.' },
          ] },
          { t: 'img', src: img('gBtQbMGASFqnW4aIaBxTOz7TirI.gif') },
          { t: 'img', src: img('l3WKbuLjz4ZZmfysvpDAmQz9oI.gif') },
          { t: 'points', items: [
            { title: 'A robust assessment tool', body: 'Businesses set the cut-off mark, time limit and role-specific questions, preview them, then share a link with applicants.' },
            { title: 'Data-driven insight', body: 'If an applicant is flagged for cheating, the system explains why. Businesses can also filter qualified candidates from every submission.' },
          ] },
          { t: 'img', src: img('HJalqOeGBtGLy4kCODRJorXeQk.png') },
        ],
      },
      {
        label: 'Applicant view',
        heading: 'The applicant view.',
        blocks: [
          { t: 'img', src: img('qJ8xHudhx8mk3PFD6g7moi8EEF4.gif') },
          { t: 'points', items: [
            { title: 'Applicant verification', body: 'Applicants open the link, fill in their details and take a selfie so Jobified can match them to their bio before the assessment.' },
            { title: 'Monitored assessments', body: 'Applicants are photographed at random during the test. The biometric check confirms the person who applied is the person taking it.' },
          ] },
          { t: 'img', src: img('8w6XFBNzHe9Zg5nStO9OTEM3jYI.png') },
        ],
      },
      {
        label: 'Reflection',
        heading: 'Top 10 finalists out of over 200 teams.',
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
    name: 'Show Love',
    title: 'Providing African creators an easy way to receive support',
    hero: img('d2BSIr9MUudggDWLO9on0lERL4.png'),
    heroCaption: 'Show Love landing page',
    meta: [
      { label: 'Industry', value: ['Creator economy'] },
      { label: 'Deliverables', value: ['Product design and strategy'] },
      { label: 'Year', value: ['2024'] },
    ],
    sections: [
      {
        label: 'Overview',
        heading: 'Fans wanted to say thank you. Creators needed a way to receive it.',
        blocks: [
          { t: 'p', text: 'African creators had no structured way to receive tips or gifts from their fans. Sales were the only real form of support, leaving little room for small gestures of appreciation.' },
          { t: 'p', text: 'We built Show Love, a tool that makes it easy for creators to receive tips and tokens of gratitude. Whether it’s ₦500 or $10, audiences now have a way to say thanks beyond words.' },
        ],
      },
      {
        label: 'My role',
        heading: 'Product strategy, end-to-end design and delivery.',
        blocks: [
          { t: 'p', text: 'I led product strategy with stakeholders, directed the end-to-end design of Show Love’s features and partnered with engineering to ship them well.' },
          { t: 'img', src: img('9k6AMyPRBvTK4bdrNAE1I4QREM.gif'), caption: 'A Show Love page' },
        ],
      },
      {
        label: 'Competitive edge',
        heading: 'Tipping in more than ten African currencies.',
        blocks: [
          { t: 'p', text: 'Competitors often limited tipping to a single currency. Show Love supports multiple currencies, including over ten African currencies, to serve creators’ diverse supporters.' },
          { t: 'img', src: img('3ZV34u2cf6ZomGrKCLtrIWTJT2I.png'), caption: 'The Show Love dashboard with multiple currencies' },
        ],
      },
      {
        label: 'Research',
        heading: 'Breaking the stigma of asking for support.',
        blocks: [
          { t: 'p', text: 'User research showed creators worried that asking for tips might look like begging. I designed a feature that lets creators personalise their tipping prompts and write custom thank-you messages. Creators use their own tone and language, which strengthens the bond with their fans.' },
          { t: 'img', src: img('aWtzrOPNs5dRwCosaRhKcVrE8.png'), caption: 'A Show Love thank-you note' },
        ],
      },
      {
        label: 'Ecosystem',
        heading: 'Branding synergy with Selar.',
        blocks: [
          { t: 'p', text: 'Show Love is a Selar product, built to amplify creators’ monetisation and deepen their bond with audiences. A dedicated section on each Show Love page sends visitors to the creator’s Selar storefront.' },
          { t: 'img', src: img('WrB3lZZ1udEa6fg6iEHZMYpBs.gif'), caption: 'A creator’s storefront section on a Show Love page' },
        ],
      },
      {
        label: 'Trade-offs',
        heading: 'Function first, to launch in the December peak.',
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
        heading: 'Strong adoption and a new revenue stream for Selar.',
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
    name: 'Blue',
    title: 'Redefining peer-to-peer payments in Nigeria',
    hero: img('xbwWtbPfhfgqUu2Tutr5vKAz1Q.png'),
    heroCaption: 'BluePersonal screens',
    meta: [
      { label: 'Industry', value: ['Fintech'] },
      { label: 'Deliverables', value: ['Product strategy', 'Design and launch'] },
      { label: 'Year', value: ['2024'] },
      { label: 'Role', value: ['Product Lead'] },
    ],
    sections: [
      {
        label: 'Overview',
        heading: 'Making QR and barcode payments the core of everyday money.',
        blocks: [
          { t: 'p', text: 'Africa’s P2P landscape was advancing, but Nigeria still faced fragmented payment flows and limited digital payment options for small businesses. Blue Fintech positioned QR and barcode payments as its core differentiator. Individuals pay seamlessly and businesses collect through QR and barcodes, solving a real weakness in Nigeria’s digital payments.' },
          { t: 'img', src: img('3Fjj2aNvNj6vd1nmxySsydB4JYY.png'), caption: 'BluePersonal home screen', tall: true },
        ],
      },
      {
        label: 'My role',
        heading: 'Leading a cross-functional team from idea to beta.',
        blocks: [
          { t: 'p', text: 'I led developers and a designer to conceptualise and build Blue’s core products, BluePersonal and BlueBusiness, from ideation to a successful beta launch. I drove strategy and feature prioritisation, oversaw the design of key features, built a design system for later iterations and kept the team working in agile cycles.' },
        ],
      },
      {
        label: 'Product',
        heading: 'Many ways to send, collect and request money.',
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
        heading: 'A financial ecosystem for individuals and businesses.',
        blocks: [
          { t: 'p', text: 'Blue built its ecosystem around QR codes and barcodes. Businesses collect by scanning a customer’s Blue code, and individuals pay by scanning a BlueBusiness code.' },
          { t: 'img', src: img('aO3c3I8B2i5dTzuAKYrM5HQEA.png'), caption: 'BlueBusiness desktop view for receiving payments' },
          { t: 'p', text: 'A BlueBusiness user scans a BluePersonal code. The customer then receives a payment request with the due date, business details and amount, which builds transparency and trust.' },
          { t: 'img', src: img('O5Th2TYBIIEZ1f2EbeoFjKsFvQ.png'), caption: 'Paying by barcode or QR scan' },
        ],
      },
      {
        label: 'Testing',
        heading: 'User testing reshaped the home screen.',
        blocks: [
          { t: 'p', text: 'The first home screen showed Send, Receive, Top-up and Withdraw. Testing showed these buttons hid the convenience of our QR and barcode ecosystem, so I changed them to Scan, Pay, Receive and Wallet.' },
          { t: 'p', text: 'I kept Receive in the top four to reinforce the P2P idea and keep money flowing within Blue. Users also liked how easy it became to share their wallet ID or QR code.' },
          { t: 'img', src: img('0MVUJIMdAfcn6poYUNZ1sAFVBok.png'), caption: 'Initial and final iterations' },
        ],
      },
      {
        label: 'Result',
        heading: 'Launched on schedule in six months, with strong beta adoption.',
        blocks: [
          { t: 'stats', items: [
            { value: '50,000+', label: 'Users, up from 500, after pitch decks that onboarded retail businesses' },
            { value: '50%', label: 'Lower recurring infrastructure costs through new vendors' },
            { value: '6 months', label: 'From idea to beta launch' },
          ] },
          { t: 'p', text: 'This success strengthened investor confidence, and management is now pursuing Series A funding.' },
        ],
      },
    ],
  },
  /* ------------------------------------------------------------------ CogentHubCX */
  {
    slug: 'cogenthub',
    name: 'Cogenthubcx.ai',
    title: 'A buyer intelligence platform for selling AI to health insurers',
    hero: img('cover.png'),
    heroCaption: 'The CogentHubCX buyer intelligence platform',
    link: { label: 'Visit the platform', href: 'https://cogenthubcx.base44.app/' },
    meta: [
      { label: 'Client', value: ['CogentHubCX.ai'] },
      { label: 'My role', value: ['Platform lead', 'PRD'] },
      { label: 'Built with', value: ['Base44', 'Anthropic API'] },
      { label: 'Year', value: ['2026'] },
    ],
    sections: [
      {
        label: 'Overview',
        heading: 'How should an AI company sell to health insurers?',
        blocks: [
          { t: 'p', text: 'CogentHubCX.ai helps B2B companies design customer experience and go-to-market work where AI supports human judgment instead of replacing it. Through the Kelley Business Marketing Academy, they asked our team to build a buyer-based framework for positioning and selling AI-enabled CX solutions to health insurance payers.' },
          { t: 'p', text: 'We delivered three things. A working AI marketing intelligence platform. A research synthesis covering payer personas, decision-maker mapping and channel strategy. And a product requirements document for scaling the platform to enterprise grade. I led the platform build and wrote the PRD.' },
          { t: 'img', src: img('site-5.png'), caption: 'The live platform, built on Base44 with the Anthropic API' },
        ],
      },
      {
        label: 'Market choice',
        heading: 'Health insurance is a trust market. CogentHubCX is a trust platform.',
        blocks: [
          { t: 'p', text: 'We weighed two markets, travel and hospitality against health insurance. Travel is a consumer market. Health insurance runs on compliance, long procurement and high stakes, which is exactly where a human-centred AI partner earns its place.' },
        ],
      },
      {
        label: 'Research',
        heading: 'We started with the people who actually buy.',
        blocks: [
          { t: 'stats', items: [
            { value: '80+', label: 'LinkedIn profiles of health insurance decision-makers analysed' },
            { value: '100+', label: 'Secondary sources, including IBISWorld, Frost & Sullivan and AHIP' },
            { value: '~$5,000', label: 'Of licensed research accessed through the IU library' },
          ] },
          { t: 'p', text: 'We also interviewed payer-side professionals across IT, finance and strategy. Four themes came up again and again.' },
          { t: 'points', items: [
            { title: 'Buying cycles are long and legal-heavy.', body: 'Compliance reviews, contracts and security requirements can stretch procurement past a year, even when the buyer already knows which vendor they want.' },
            { title: 'AI must earn trust and be easy to understand.', body: 'Finance leaders struggle to justify AI when ROI is hard to quantify. Vendors that overpromise lose credibility fast.' },
            { title: 'Poor data quality creates AI risk.', body: 'Without clean records and identity resolution, personalisation and automation deliver poor results.' },
            { title: 'AI fails without clear operational goals.', body: 'Projects stall when they aren’t tied to business outcomes, KPIs and real workflows.' },
          ] },
        ],
      },
      {
        label: 'Buyers',
        heading: 'Four buyers control every deal, and one of them never takes the meeting.',
        blocks: [
          { t: 'points', items: [
            { title: 'Technical buyer, CIO or VP of IT', body: 'Owns the integration decision and can kill the deal before finance ever sees it.' },
            { title: 'Economic buyer, CFO or VP of Finance', body: 'Controls the budget and gives the final yes, based on ROI evidence.' },
            { title: 'Champion, operations lead', body: 'The internal advocate who carries your materials through the organisation and builds consensus.' },
            { title: 'Gatekeeper, AI governance task force', body: 'A newer cross-functional committee with veto power over AI ethics, explainability and compliance.' },
          ] },
          { t: 'img', src: img('slide-07.png'), caption: 'Who controls the budget in a health insurance organisation' },
        ],
      },
      {
        label: 'Journey map',
        heading: 'From unaware to deciding, each buyer needs different content at a different stage.',
        blocks: [
          { t: 'p', text: 'We mapped five stages, from unaware to problem aware, solution aware, evaluating and deciding. For each buyer we named the channels they trust and the stage where they enter. Champions respond to LinkedIn thought leadership and workshops early on. Technical buyers want whitepapers and HITRUST or SOC 2 documentation. The governance task force is reached through the champion, never by direct outreach. Finance leaders trust peer referrals, conference introductions and ROI calculators.' },
          { t: 'img', src: img('slide-08.png'), caption: 'Customer journey map by buyer, channel and stage' },
        ],
      },
      {
        label: 'Framework',
        heading: 'AI does the research and drafting. Humans own the trust.',
        blocks: [
          { t: 'p', text: 'We designed AI as a layer in the go-to-market workflow, not a replacement for it.' },
          { t: 'list', items: [
            'Research layer. AI identifies target accounts, pain points and buyer roles from LinkedIn, CRM data and industry signals.',
            'Persona messaging layer. AI maps outreach to the right buyer and drafts role-specific messages.',
            'Outreach workflow layer. AI prepares follow-ups, channel choices and buyer briefings once trust signals appear.',
          ] },
          { t: 'p', text: 'Every high-trust moment stays human. Referral outreach, demos and all commercial conversations are reviewed by a person before anything reaches a buyer.' },
          { t: 'img', src: img('slide-11.png'), caption: 'The gaps we found and how the platform answers them' },
        ],
      },
      {
        label: 'Platform',
        heading: 'We didn’t stop at recommendations. We built the tool.',
        blocks: [
          { t: 'p', text: 'The platform gives CogentHubCX’s marketing team buyer intelligence in one place. Each buyer profile shows their pressures, the channels they trust, the signals that build trust, key moments, a playbook and what to avoid. The journey map shows every touchpoint from unaware to close, and where AI should and shouldn’t be used.' },
          { t: 'img', src: img('site-2.png'), caption: 'Buyer profiles for technical and financial buyers' },
          { t: 'img', src: img('site-3.png'), caption: 'The journey from unaware to close' },
          { t: 'img', src: img('site-4.png'), caption: 'Playbooks and key moments for each buyer' },
        ],
      },
      {
        label: 'Roadmap',
        heading: 'Three phases from prototype to growth engine.',
        blocks: [
          { t: 'points', items: [
            { title: 'Deploy now', body: 'Two buyer personas, ten outreach templates across all five journey stages, and a human review queue on every AI output.' },
            { title: 'Expand', body: 'CRM integration, all four personas and two adjacent verticals.' },
            { title: 'Scale', body: 'Predictive lead scoring, account-based automation and white-label deployment for enterprise clients.' },
          ] },
          { t: 'img', src: img('slide-15.png'), caption: 'The three-phase roadmap' },
        ],
      },
      {
        label: 'Reflection',
        heading: 'What this project taught me.',
        blocks: [
          { t: 'points', items: [
            { title: 'AI fluency is a new kind of professional literacy.', body: 'Building the tool ourselves changed the quality of our recommendations.' },
            { title: 'Primary research is irreplaceable.', body: 'The interviews told us things no report could, especially about procurement and trust.' },
            { title: 'Human judgment is the differentiator.', body: 'The best AI workflow is the one that knows where to hand back to a person.' },
          ] },
          { t: 'h3', text: 'Team' },
          { t: 'list', items: ['Shravani Kharote, Team Lead and Research', 'Valeria Naldos, Research and Framework Design', 'Micah Jackson, Research and AI Integration'] },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ The Heritage Group */
  {
    slug: 'heritage',
    name: 'The Heritage Group',
    title: 'Is a university patent for self-healing asphalt worth the investment?',
    hero: img('cover.png'),
    meta: [
      { label: 'Client', value: ['The Heritage Group'] },
      { label: 'My role', value: ['Commercialisation lead'] },
      { label: 'Programme', value: ['Entrepreneurial Innovation Academy'] },
      { label: 'Year', value: ['2026'] },
    ],
    sections: [
      {
        label: 'Overview',
        heading: 'A smart polymer that could make roads last longer, but only if the numbers work.',
        blocks: [
          { t: 'p', text: 'The Heritage Group asked our team to evaluate LSU patent US 10,954,390, a shape memory polymer that helps asphalt spring back in summer heat and stay flexible in winter cold. In theory, it fixes both rutting and cracking.' },
          { t: 'p', text: 'We tested the technology, sized the prize for every possible lab result, and recommended one of four pathways. I led commercialisation, covering pricing, market sizing and the go-to-market plan.' },
          { t: 'img', src: img('slide-01.png'), caption: 'Shape memory polymer asphalt, patent evaluation and recommendation' },
        ],
      },
      {
        label: 'Technology',
        heading: 'The patent is granted, but its performance is unproven.',
        blocks: [
          { t: 'p', text: 'The patent was granted in March 2021 and runs to June 2039, giving about twelve years of protection. It covers the US only and has a sole inventor. What’s proven is the patent itself. What isn’t shown yet is that it works in real binder, the working dose, and its cost, storage and field life.' },
          { t: 'img', src: img('slide-04.png') },
        ],
      },
      {
        label: 'Feasibility',
        heading: 'Four lab tests decide if it works. It must work at 5 lb a ton or less to pay.',
        blocks: [
          { t: 'list', items: [
            'MSCR, for summer rutting. Does it spring back after hot, heavy loading?',
            'BBR, for winter cracking. Does it stay flexible in the cold?',
            'Storage. Does the polymer stay mixed in a hot tank?',
            'LAS, for fatigue. How many load cycles before it cracks?',
          ] },
          { t: 'img', src: img('slide-05.png') },
        ],
      },
      {
        label: 'Applications',
        heading: 'Start with high-stress state roads, where Heritage already sells.',
        blocks: [
          { t: 'p', text: 'We scored five concepts on failure cost, channel fit, speed and tonnage. High-stress DOT roads came out first. Airports and disaster-prone roads follow in phase two. Racing surfaces are marketing only, since they buy under 30,000 tons a year and DOTs won’t accept racetrack results as proof for public roads.' },
          { t: 'img', src: img('slide-06.png') },
        ],
      },
      {
        label: 'Commercialisation',
        heading: 'Heritage profits only if the road lasts at least 15% longer.',
        blocks: [
          { t: 'p', text: 'I priced the polymer by what a longer-lasting road saves a state DOT on a $120 ton of mix. Heritage charges half that value, so the DOT still keeps the other half as savings. Polymer cost stays the same in every case, 5 lb at $1.50 a lb. Below a Significant result, every ton loses money.' },
          { t: 'img', src: img('slide-07.png'), caption: 'Value by lab result tier, per ton of mix' },
          { t: 'stats', items: [
            { value: '$8.3B', label: 'Total addressable market, all US asphalt mix a year' },
            { value: '$1.24B', label: 'Serviceable market, the 15% using modified binder' },
            { value: '$9M to $28M', label: 'Annual profit at a Significant or Game changing result' },
          ] },
          { t: 'img', src: img('slide-08.png'), caption: 'Market size and value at stake' },
          { t: 'p', text: 'The go-to-market follows the evidence. Prove it in the lab, qualify it with INDOT on a real road, then scale through Heritage’s asphalt terminals.' },
          { t: 'img', src: img('slide-09.png'), caption: 'Prove, qualify, scale' },
        ],
      },
      {
        label: 'Recommendation',
        heading: 'Spend $150k on research first. Pilot only if the result is Significant or better.',
        blocks: [
          { t: 'p', text: 'No money beyond $150k moves until two gates are passed. First, LSU shares its dose and lab data. Second, the results reach Significant or better. If they do, Heritage funds a $300k to $400k pilot on a real road, then licenses with a fee plus a 2 to 5% royalty. If not, Heritage passes and revisits only if a cheaper polymer or lower dose appears.' },
          { t: 'img', src: img('slide-11.png') },
        ],
      },
      {
        label: 'Reflection',
        heading: 'What the judges said, and what I took from it.',
        blocks: [
          { t: 'p', text: 'Judges scored us 43.25 out of 50 and gave full marks for teamwork. They singled out the logical progression and the clear tie between lab performance, revenue and a go or no-go decision.' },
          { t: 'p', text: 'Their main push was to hear more from the customer, meaning which performance a DOT contractor would actually adopt, and to count system-level value such as labour saved by longer road life. Both are lessons I now build into every commercial case.' },
          { t: 'h3', text: 'Team' },
          { t: 'list', items: ['Neleena Paul, Technology assessment', 'Erjon Tafaj, Risk and pathway'] },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ Elevate Ventures */
  {
    slug: 'elevate',
    name: 'Elevate Ventures',
    title: 'Why we told an investment committee to pass, and what would change our mind',
    hero: img('cover.png'),
    badge: '1st Place, Elevate Ventures Competition',
    meta: [
      { label: 'Client', value: ['Elevate Ventures'] },
      { label: 'Company', value: ['PrecisionCare AI'] },
      { label: 'Deliverables', value: ['Due diligence report', 'Investment committee deck'] },
      { label: 'Year', value: ['2026'] },
    ],
    sections: [
      {
        label: 'Overview',
        heading: 'A $1.4M note for a medical device that measures soft-tissue therapy.',
        blocks: [
          { t: 'p', text: 'PrecisionCare AI is a pre-revenue medical device and data platform in Indianapolis. Its handheld system captures the force, motion, angle, area and stroke of soft-tissue therapy as structured data. The company asked for a $1.4M convertible note at a $4.0M cap.' },
          { t: 'p', text: 'In one intensive week, our team of three ran full due diligence and presented a recommendation to Elevate Ventures’ investment committee.' },
          { t: 'img', src: img('slide-02.png'), caption: 'Our executive recommendation' },
        ],
      },
      {
        label: 'Research',
        heading: 'The 35% dropout rate is real. Measurement fixes only a slice of it.',
        blocks: [
          { t: 'p', text: 'Management’s case rested on patients dropping out of therapy. We tested it with 12 clinician interviews and 4 physical therapy site visits. Affordability was the most cited reason patients stop, then scheduling, then not seeing improvement. Only the last one is something objective measurement can touch.' },
          { t: 'img', src: img('slide-03.png') },
        ],
      },
      {
        label: 'Product',
        heading: 'Strong engineering, a clear workflow and an issued patent.',
        blocks: [
          { t: 'p', text: 'The therapist treats with the device, the system measures each stroke, the session is stored with the patient’s history, and clinicians learn from reports and dashboards. The company has an issued US patent, $1.2M in NIH funding and experienced medtech leadership.' },
          { t: 'img', src: img('slide-04.png') },
        ],
      },
      {
        label: 'Market',
        heading: 'Rebuilt from the bottom up, the market is real but niche.',
        blocks: [
          { t: 'stats', items: [
            { value: '$820M', label: 'Our bottom-up TAM, against management’s $17.8B' },
            { value: '$598M', label: 'Serviceable market the product and channel can reach today' },
            { value: '$212M', label: 'Obtainable market within three years' },
          ] },
          { t: 'img', src: img('slide-06.png') },
        ],
      },
      {
        label: 'Economics',
        heading: 'Acquisition costs outgrow the economics of the installed base.',
        blocks: [
          { t: 'p', text: 'Only 25% of a site’s first-year revenue is recurring, and software is just 6.4% of the 2027 plan. Our model showed the cost to win a site rising from $4,217 in 2027 to $14,058 by 2030, with recurring payback stretching to 60.7 months on a device built to last 36.' },
          { t: 'img', src: img('slide-09.png') },
        ],
      },
      {
        label: 'Recommendation',
        heading: 'Pass for now, with four clear gates to come back.',
        blocks: [
          { t: 'list', items: [
            'A signed enterprise agreement at a stated price, with a named budget owner.',
            'A Phase III study showing better completion rates than a matched control.',
            'Ten paying sites, each clearing customer acquisition payback inside 18 months.',
            'One college or pro sports programme paying from its own budget.',
          ] },
          { t: 'img', src: img('slide-10.png'), caption: 'Traction today and the gates to re-engage' },
          { t: 'p', text: 'We also gave the committee an alternative. If it wanted to stay close, it could fund a $250k evidence bridge ring-fenced to the Phase III study, with a right of first refusal on the next round.' },
          { t: 'img', src: img('slide-12.png'), caption: 'What they asked for, why we pass, and what would change it' },
        ],
      },
      {
        label: 'Reflection',
        heading: 'A good company aimed at the wrong buyer.',
        blocks: [
          { t: 'p', text: 'Our recommendation won first place. The lesson I keep is that primary research can overturn a pitch deck’s central claim. Twelve conversations with clinicians reshaped a thesis built on a single statistic, and turning that into clear, testable gates made the pass useful to the founders as well as the investors.' },
          { t: 'h3', text: 'Team' },
          { t: 'list', items: ['Ansaf Raza', 'Ayush Mishra'] },
        ],
      },
    ],
  },

];

/* resolve file names to local paths, and GIFs to looping videos */
const local = (slug: string, f: string) => `/assets/cases/${slug}/${f.replace(/^@/, '').replace(/\.\w+$/, '')}`;
for (const c of cases) {
  c.hero = local(c.slug, c.hero) + '.webp';
  for (const s of c.sections) s.blocks = s.blocks.map(b => {
    if (b.t !== 'img' || !b.src.startsWith('@')) return b;
    const base = local(c.slug, b.src);
    return b.src.endsWith('.gif') ? { t: 'loop', src: base + '.mp4', poster: base + '.webp', caption: b.caption } : { ...b, src: base + '.webp' };
  });
}

export const caseBySlug = (s: string) => cases.find(c => c.slug === s);
