// All site copy lives here. Source: portfolio-content.md.
// Anything left as '' is hidden on the page until it is filled in.

export const site = {
  name: 'Samuel Okechukwu',
  firstName: 'Samuel',
  role: 'AI Software Engineer',
  location: 'Lagos, Nigeria',
  timeZone: 'Africa/Lagos',
  timeZoneLabel: 'WAT',
  email: 'samex150@gmail.com',
  // Put the CV in /public (e.g. public/samuel-okechukwu-cv.pdf) and set this
  // to '/samuel-okechukwu-cv.pdf'. Empty hides every "Download CV" button.
  cvUrl: '/samuel-okechukwu-cv.pdf',
};

// Empty urls are filtered out by activeSocials().
export const socials = [
  { id: 'x', label: 'X', url: 'https://x.com/official_leumas' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/samuel-okechukwu/' },
  { id: 'github', label: 'GitHub', url: 'https://github.com/Leumars-o' },
  { id: 'hashnode', label: 'Blog', url: 'https://samuel-o.hashnode.dev/' },
  { id: 'email', label: 'Email', url: `mailto:${site.email}` },
];

export const activeSocials = (list = socials) =>
  list.filter((s) => typeof s.url === 'string' && s.url.trim() !== '');

export const navLinks = [
  { id: 'about', title: 'About' },
  { id: 'tech', title: 'Tech' },
  { id: 'projects', title: 'Projects' },
  { id: 'experience', title: 'Experience' },
  { id: 'contact', title: 'Contact' },
];

export const hero = {
  heading: "Hi, I'm Samuel",
  subtext:
    'I put AI models into production, from the voice and chat systems people talk to, to the infrastructure that keeps them fast.',
  ticker: [
    'Model serving',
    'Voicebots',
    'Chatbots',
    'Inference performance',
    'Evaluation',
    'Full-stack',
    'Infrastructure',
  ],
};

export const about = {
  eyebrow: 'Introduction',
  heading: 'Overview',
  lead: "I'm a software engineer with a growing focus on artificial intelligence and machine learning. My experience spans full-stack development, AI integration and IT infrastructure.",
  body: 'Most recently I worked at Huawei Technologies in Lagos, running an AI contact center platform in production for regulated enterprise clients. I enjoy working across the stack, combining software engineering, automation and infrastructure to solve real problems and take ideas into production.',
  stats: [
    { value: 35, suffix: '%', label: 'More efficient profile extraction' },
    { value: 25, suffix: '%', label: 'Better candidate-to-job matching' },
    { value: 40, suffix: '%', label: 'Fewer system failures' },
    { value: 3, suffix: ' days', label: 'Developer onboarding, down from 2 weeks' },
  ],
};

export const services = [
  {
    title: 'AI and ML Systems',
    description: 'Serving, tuning and evaluating models in production',
  },
  {
    title: 'Conversational AI',
    description:
      'Voicebots and chatbots across phone, WhatsApp, web chat, email and SMS',
  },
  {
    title: 'Backend Development',
    description: 'APIs, databases and integrations with Python, Flask and Django',
  },
  {
    title: 'Infrastructure and DevOps',
    description: 'Linux, Docker, networking and monitoring',
  },
];

// `icon` is a simple-icons export name.
export const technologies = [
  { name: 'Python', icon: 'siPython' },
  { name: 'JavaScript', icon: 'siJavascript' },
  { name: 'C', icon: 'siC' },
  { name: 'Rust', icon: 'siRust' },
  { name: 'PyTorch', icon: 'siPytorch' },
  { name: 'vLLM', icon: 'siVllm' },
  { name: 'CUDA', icon: 'siNvidia' },
  { name: 'Flask', icon: 'siFlask' },
  { name: 'Django', icon: 'siDjango' },
  { name: 'PostgreSQL', icon: 'siPostgresql' },
  { name: 'MySQL', icon: 'siMysql' },
  { name: 'MongoDB', icon: 'siMongodb' },
  { name: 'Docker', icon: 'siDocker' },
  { name: 'Linux', icon: 'siLinux' },
  { name: 'Git', icon: 'siGit' },
  { name: 'GitHub', icon: 'siGithub' },
];

export const skills = [
  {
    group: 'ML systems',
    items: [
      'Inference serving',
      'Continuous batching and KV cache',
      'Latency, throughput and memory trade-offs',
      'Performance profiling and trace analysis',
      'Debugging distributed workloads',
      'Evaluation and rubric design',
      'NLP, ASR and TTS pipelines',
      'Monitoring and observability',
    ],
  },
  {
    group: 'Practice',
    items: [
      'API development',
      'SQL',
      'Shell scripting',
      'Unit testing (xUnit)',
      'Object-oriented programming',
      'Agile',
    ],
  },
];

// `art` picks the illustration in ProjectArt.jsx; `theme` the card colours.
// `links`: the first is the filled button, the rest are outlined.
export const projects = [
  {
    slug: 'second-screen-copilot',
    name: 'Second Screen Copilot',
    kind: 'AI · In development',
    description:
      'A real-time copilot for live calls. A light agent on the PC reads the screen and the conversation, and answers stream to your phone, so nothing ever shows up in a screen-share.',
    detail:
      'Local-first: screen text from accessibility APIs with OCR fallback, separate mic and system-audio transcripts, a decision model that picks when to answer, and an end-to-end encrypted relay to the phone. Target: under 1.5 s to the first word.',
    tags: ['Rust', 'Tauri', 'Next.js', 'Speech-to-text', 'LLM routing'],
    links: [{ label: 'View on GitHub', url: 'https://github.com/Leumars-o/second-screen-copilot' }],
    art: 'copilot',
    theme: { bg: '#f4dccb', ink: '#8a2c0d' },
  },
  {
    slug: 'verdger-ai',
    name: 'Verdger AI',
    kind: 'Hackathon winner',
    description:
      "A Python-based AI trading agent that works inside Telegram. It analyses crypto market data, spots trends and suggests trades based on each user's risk tolerance.",
    detail: 'Winner, AI Agents category, The Africa Hack (February 2025).',
    tags: ['Python', 'AI agent', 'Telegram bot'],
    links: [
      { label: 'View on Devpost', url: 'https://devpost.com/software/verdger-ai' },
      { label: 'GitHub', url: 'https://github.com/Leumars-o/Sol_trading_agent' },
    ],
    art: 'trading',
    theme: { bg: '#d9e4c3', ink: '#24400f' },
  },
  {
    slug: 'ai-contact-center',
    name: 'AI Contact Center',
    kind: 'Work case study · Huawei',
    description:
      'A production platform running speech recognition, language understanding and text-to-speech models behind voicebots, chatbots and agent assist for regulated enterprise clients.',
    detail:
      'My part: tuned serving performance, built multi-turn conversation flows, designed model evaluations and traced latency problems through the full pipeline.',
    tags: ['vLLM', 'PyTorch', 'CUDA', 'NLP', 'ASR', 'TTS'],
    links: [],
    art: 'pipeline',
    theme: { bg: '#dcd5f6', ink: '#3a1fc1' },
  },
  {
    slug: 'talent-matching',
    name: 'Talent Matching',
    kind: 'Work case study · M365 Connect',
    description:
      'An AI-powered recruitment platform that matches candidates to jobs automatically.',
    detail:
      'My part: built the scraping, data cleaning and database workflows, improving matching accuracy by 25% and cutting system failures by 40%.',
    tags: ['Python', 'Django', 'Web scraping', 'Webhooks'],
    links: [],
    art: 'matching',
    theme: { bg: '#cde3d6', ink: '#145c3a' },
  },
  {
    slug: 'o2c-bridge',
    name: 'O2C-Bridge',
    kind: 'Integration service',
    description:
      'An order-to-cash integration service. Orders come in from a store, are paid through Stripe, invoiced in an ERP and synced to a CRM and a carrier, and it recovers when those systems drift apart.',
    detail:
      'Webhooks land in a deduplicating inbox; every outbound call goes through a transactional outbox with retries and dead-lettering; money lives in an append-only ledger; a reconciler proposes fixes, and an ops portal replays them with an audit trail.',
    tags: ['Python', 'Django', 'Celery', 'PostgreSQL', 'Redis', 'Stripe'],
    links: [{ label: 'View on GitHub', url: 'https://github.com/Leumars-o/o2c-bridge' }],
    art: 'o2c',
    theme: { bg: '#d4e2ee', ink: '#123a63' },
  },
  {
    slug: 'onchain-invoicing',
    name: 'On-chain Invoicing',
    kind: 'Smart contract · Stacks',
    description:
      'A Clarity smart contract for creating and paying invoices on the Stacks blockchain, with a web app (Luna) for generating and paying them.',
    detail:
      'Standard invoices are paid in full by one named payer; flexible invoices can be paid in parts by anyone, never past the total. Self-payment is blocked.',
    tags: ['Clarity', 'Stacks', 'Smart contracts'],
    links: [
      { label: 'Live demo', url: 'https://luna-pearl-rho.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/Leumars-o/onchain-invoicing' },
    ],
    art: 'invoice',
    theme: { bg: '#efe2b4', ink: '#5a4200' },
  },
  {
    slug: 'more',
    name: 'More on GitHub',
    kind: 'Open source',
    description: 'Experiments, tools and side projects, all in the open.',
    detail: '',
    tags: ['github.com/Leumars-o'],
    links: [{ label: 'Open GitHub', url: 'https://github.com/Leumars-o' }],
    art: 'github',
    theme: { bg: '#ff4500', ink: '#fefcf6' },
  },
];

export const experiences = [
  {
    role: 'AI Software Engineer',
    company: 'Huawei Technologies',
    location: 'Lagos, Nigeria',
    start: 'May 2025',
    end: 'Oct 2026',
    points: [
      "Deployed and ran Huawei's AI Contact Center in production for regulated enterprise clients.",
      'Tuned concurrency, session capacity and resource allocation to balance latency, throughput and memory under peak traffic.',
      'Served and benchmarked LLM and NLU models with vLLM and PyTorch on CUDA GPUs.',
      'Built multi-turn voicebot and chatbot flows, and connected them to WhatsApp, web chat, email and SMS.',
      'Designed test suites and scoring rubrics for intent matching, speech accuracy and response time.',
      'Acted as technical lead for key accounts, documenting systems and training client teams.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'M365 Connect',
    location: 'Remote, Germany',
    start: 'Nov 2024',
    end: 'May 2025',
    points: [
      'Improved the core of an AI-powered talent platform using Python and Django.',
      'Built web scrapers that made profile extraction 35% more efficient.',
      'Improved candidate-to-job matching accuracy by 25% through better data cleaning.',
      'Cut system failures by 40% with optimised database workflows.',
      'Wrote documentation that reduced developer onboarding from 2 weeks to 3 days.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Freelance',
    location: 'Remote, Nigeria',
    start: 'Apr 2024',
    end: 'Oct 2024',
    points: [
      'Delivered custom software for multiple clients with a 95% satisfaction rate.',
      'Built and deployed responsive web applications with Python, JavaScript and C.',
      'Made data retrieval 30% faster through better database design and queries.',
    ],
  },
  {
    role: 'IT Technician (Intern)',
    company: 'Imo State Newspapers',
    location: 'Owerri, Nigeria',
    start: 'Jan 2024',
    end: 'Mar 2024',
    points: [
      'Designed, built and maintained an e-newspaper website that increased readership by 40%.',
      'Managed the local network for more than 30 staff.',
      'Set up regular backups and resolved technical issues within 24 hours.',
    ],
  },
];

export const education = [
  { course: 'Encode x Solana Rust Bootcamp', provider: 'Encode Club', dates: 'Mar – Apr 2025' },
  { course: 'AI Career Essentials', provider: 'ALX Africa', dates: 'Jun – Sep 2024' },
  { course: 'Full Stack Software Engineering', provider: 'ALX Africa', dates: 'Jul 2023 – Nov 2024' },
  { course: 'Introduction to Networks', provider: 'Cisco Networking Academy', dates: 'Apr – Oct 2022' },
  // TODO: add the field of study, e.g. 'B.Tech, Computer Science'
  { course: 'B.Tech', provider: 'Federal University of Technology Owerri', dates: 'Nov 2016 – Jul 2022' },
];

export const contact = {
  eyebrow: 'Get in touch',
  heading: 'Contact',
  intro: 'Have a role or a project in mind? Send me a message.',
  button: 'Send message',
  success: "Message sent. Thanks, I'll reply by email.",
  error: `That didn't send. Please email ${site.email} instead.`,
};
