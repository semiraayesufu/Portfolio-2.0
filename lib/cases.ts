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
