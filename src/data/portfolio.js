export const profile = {
  firstName: 'SOUJANYA',
  lastName: 'BANIK',
  name: 'Soujanya Banik',
  nickname: 'Bone-ick',
  brand: 'Studio Banik',
  role: 'Student · Creative',
  heroInterests: [
    'Creative Direction',
    'Product Design',
    'Mathematics',
    'Computer Science',
    'Art History',
  ],
  taglinePrefix: 'I believe design is meant to',
  taglineHighlight: 'serve the people',
  taglineEnd: 'around it.',
  taglineSub:
    'Exploring the intersection of tech, art & human-centered innovation.',
  location: 'India',
  cityFull: 'Kolkata, India',
  availability: 'Open to new work & good problems',
  greeting: 'my name is',
  aboutHeading: "Hey, what's up?",
  aboutSubline: 'call me Banik (or "Bone-ick", as my friends call me)',
  aboutShort:
    "I'm a 16 year old high school junior who believes meaningful innovation happens when it serves the people and contexts around it.\n\nI want to understand how history and culture can shape the way we approach contemporary design and technology, and I'm exploring the intersections between the three.\n\nHere's to building cool things!!",
  aboutMotto: 'In Delusional Optimism we trust.',
  portraitUrl: '/images/soujanya-polaroid.jpg',
  education: [
    {
      school: 'The Heritage School, Kolkata',
      detail: 'Expected Graduation · March 2028',
    },
    {
      school: 'Loreto Convent Entally, Kolkata',
      detail: 'Graduated March 2026 · ICSE Science 95.2%',
    },
  ],
  email: 'studiobanik03@gmail.com',
  web3formsKey: '',
  linkedinUrl: 'https://www.linkedin.com/in/soujanya-banik',
  instagramUrl: 'https://www.instagram.com/studiobanik',
  pinterestUrl: 'https://pin.it/1oAIizyKR',
  resumeUrl: '/Soujanya-Banik-Resume.pdf',
}

export const navLinks = [
  { label: 'Home', href: '#top', route: 'home' },
  { label: 'About', href: '#about', route: 'home' },
  { label: 'Projects', href: '#projects', route: 'home' },
  { label: 'Experience', href: '#experience', route: 'experience' },
  { label: 'Exploration', href: '#exploration', route: 'home' },
]

export const skillStickers = [
  { label: 'Art', bg: '#f6c945', ink: '#191816', rotate: '-1.5deg' },
  { label: 'Design', bg: '#9cdbb2', ink: '#191816', rotate: '1deg' },
  { label: 'Creative Direction', bg: '#e4573d', ink: '#191816', rotate: '-1.2deg' },
  { label: 'Prototyping', bg: '#2563eb', ink: '#fffdf8', rotate: '1.4deg' },
  { label: 'Mathematics', bg: '#faebb2', ink: '#191816', rotate: '-1deg' },
  { label: 'Computer Science', bg: '#b8ccf9', ink: '#191816', rotate: '1.2deg' },
]

export const projects = [
  {
    id: '01',
    tabLabel: 'BUILDING NOW',
    title: 'Off Syllabus',
    image: '/images/off-syllabus.jpg',
    year: '2026',
    date: 'BUILDING NOW · PODCAST',
    category: 'Podcast & Media',
    role: 'Creator & Host',
    featured: true,
    summary:
      'A podcast I am actively building where we interview alumni and curious minds about the real stories, detours, and lessons that never make it onto a syllabus.',
    problem:
      'Most student conversations only highlight polished achievements instead of the messy, honest paths behind them.',
    process:
      'Developing episode formats, guest outreach, visual identity, and research scripts.',
    outcome: 'First episodes in active development.',
    tools: ['Podcasting', 'Storytelling', 'Branding'],
    theme: 'sun',
    tabColor: '#e4573d',
    tabInk: '#fffdf8',
    accentTag: '#191816',
  },
  {
    id: '02',
    tabLabel: 'PROJECT 02',
    title: 'Athneon 2.0 — From Silicon to Sentience',
    year: '2026',
    date: '2026',
    category: 'Creative Direction',
    role: 'Creative Director · The Heritage School',
    featured: true,
    summary:
      "Spearheaded the creative direction and visual identity of The Heritage School's annual inter-school technology fest — blending retro-tech nostalgia, futuristic systems, and digital storytelling.",
    problem:
      'Tech fests often look identical — dark neon clichés without a real point of view or cohesive visual story.',
    process:
      'Built a unified creative direction around "From Silicon to Sentience," spanning event branding, promotional campaigns, digital content, and presentation decks while coordinating creative teams.',
    outcome:
      'Delivered a consistent, memorable visual identity across digital and physical touchpoints that brought tech, design, and digital culture together.',
    tools: ['Creative Direction', 'Visual Identity', 'Retro-Tech'],
    theme: 'dark',
    tabColor: '#2563eb',
    tabInk: '#fffdf8',
    accentTag: '#f6c945',
  },
  {
    id: '03',
    tabLabel: 'RESEARCH',
    title: 'Sustainable Packaging Research',
    year: '2026',
    date: 'RESEARCH · 2026',
    category: 'Research & Product',
    role: 'Student Researcher & Designer',
    featured: false,
    summary:
      'An ongoing research product exploring smarter, more sustainable packaging systems — looking at materials, usability, and real-world impact.',
    problem:
      'Everyday packaging generates massive waste while ignoring cost, durability, and practical user behavior.',
    process:
      'Investigating eco-friendly materials, lifecycle trade-offs, and product prototypes grounded in human-centered thinking.',
    outcome: 'Research and prototyping currently underway.',
    tools: ['Research', 'Sustainability', 'Prototyping'],
    theme: 'cream',
    tabColor: '#1f8a54',
    tabInk: '#fffdf8',
    accentTag: '#9cdbb2',
  },
  {
    id: '04',
    tabLabel: 'PYTHON · MATH',
    title: "Newton's Fractals",
    year: '2026',
    date: 'PYTHON · 2026',
    category: 'Code & Math',
    role: 'Math & Python Programmer',
    featured: false,
    summary:
      "A Python-coded exploration visualizing Newton's root-finding method across the complex plane — turning iterative calculus into hypnotic, intricate fractal art.",
    problem:
      'Complex numerical methods often stay trapped in abstract equations without showing their surprising visual beauty.',
    process:
      'Implemented Newton–Raphson iteration over complex grids in Python, mapping convergence roots and iteration counts into custom color palettes.',
    outcome: 'Interactive visual outputs bridging mathematics, code, and generative art.',
    tools: ['Python', 'Applied Math', 'Generative Art'],
    theme: 'dark',
    tabColor: '#2563eb',
    tabInk: '#fffdf8',
    accentTag: '#9cdbb2',
  },
  {
    id: '05',
    tabLabel: 'PROJECT 05',
    title: 'Metamorphic Merch',
    year: '2025',
    date: '2025',
    category: 'Product & Brand',
    role: 'Merchandise Design Lead · Team of 8',
    featured: false,
    summary:
      'Built and operated a student-run Shopify store selling innovative fashion — leading merchandise concepts for colour-changing clothing and LED-integrated apparel.',
    problem:
      'Student merch usually plays it safe with basic printed tees; we wanted apparel that sparked curiosity and merged tech with wearability.',
    process:
      'Collaborated with a team of 8 from concept to storefront launch, exploring reactive materials, LED apparel ideas, messaging, and customer psychology.',
    outcome:
      'Launched the live Shopify storefront under the Metamorphic Merch brand (preview password: TeamMeta).',
    tools: ['Merch Design', 'Shopify', 'Entrepreneurship'],
    theme: 'sun',
    tabColor: '#f6c945',
    tabInk: '#191816',
    accentTag: '#191816',
  },
  {
    id: '06',
    tabLabel: 'PROJECT 06',
    title: 'Future Forward',
    year: '2026',
    date: 'BUILDING · 2026',
    category: 'Community & Build',
    role: 'President & Builder',
    featured: false,
    summary:
      'A student-led college and career platform I am actively building — helping students discover higher education pathways, extracurriculars, and real opportunities.',
    problem:
      'Students often struggle to find honest, peer-led guidance on colleges, careers, and building meaningful projects early.',
    process:
      'Designing newsletters, website content, outreach workflows, and community programming alongside team members.',
    outcome: 'Actively growing — more launches coming soon.',
    tools: ['Leadership', 'Community', 'Product'],
    theme: 'dark',
    tabColor: '#1f8a54',
    tabInk: '#fffdf8',
    accentTag: '#f6c945',
  },
  {
    id: '07',
    tabLabel: 'PROJECT 07',
    title: 'Art Portfolio',
    year: '2026',
    date: 'COMING SOON',
    category: 'Art & Visuals',
    role: 'Artist & Illustrator',
    featured: false,
    summary:
      'A dedicated collection of my drawings, studies, paintings, and hands-on artwork — soon to be linked externally once uploaded.',
    problem:
      'My studio art deserves its own quiet gallery space separate from design systems and tech projects.',
    process:
      'Curating scans, sketchbook pages, and personal studies across traditional and digital mediums.',
    outcome: 'Upload & external portfolio link coming soon.',
    tools: ['Fine Art', 'Sketching', 'Procreate'],
    theme: 'cream',
    tabColor: '#2563eb',
    tabInk: '#fffdf8',
    accentTag: '#f6c945',
  },
  {
    id: '08',
    tabLabel: 'PROJECT 08',
    title: 'LCE_2024–25 — School Magazine',
    year: '2024',
    date: '2023–24',
    category: 'Editorial & Print',
    role: 'Chief Editor · Team of 10',
    featured: false,
    summary:
      'Led a 10-student editorial team from concept and layout delegation through final publication under tight school deadlines.',
    problem:
      'Coordinating dozens of student voices and visual spreads into one cohesive print issue without losing the deadline.',
    process:
      'Delegated editorial roles, managed art direction and pacing across spreads, and oversaw final review and production.',
    outcome: 'Delivered the complete LCE_2024–25 issue on schedule.',
    tools: ['Editorial Design', 'Leadership', 'Print'],
    theme: 'cream',
    tabColor: '#e4573d',
    tabInk: '#fffdf8',
    accentTag: '#9cdbb2',
  },
  {
    id: '09',
    tabLabel: 'PROJECT 09',
    title: "Concord'24 — Multimedia Videography",
    year: '2024',
    date: '2024',
    category: 'Film & Media',
    role: 'Videography & Editing · 1st Place',
    featured: false,
    summary:
      'The one project where it all started — won 1st Place in Multimedia Videography at Concord’24.',
    problem:
      'Telling a tight, evocative visual story inside a competitive inter-school multimedia brief.',
    process:
      'Combined pacing, sound, storytelling, and crisp post-production edits.',
    outcome: 'Awarded 1st Place at Concord’24.',
    tools: ['Videography', 'Editing', 'Storytelling'],
    theme: 'sun',
    tabColor: '#1f8a54',
    tabInk: '#fffdf8',
    accentTag: '#191816',
  },
  {
    id: '10',
    tabLabel: 'PROJECT 10',
    title: "Youthopia'26",
    year: '2026',
    date: '2026 · IN PROGRESS',
    category: 'Creative Direction',
    role: 'Creative Director',
    featured: false,
    summary:
      'Currently developing the creative direction and visual world for Youthopia’26. Check back soon for the full story.',
    problem: 'Work in progress — defining the narrative, theme, and visual language.',
    process: 'Sketching directions, systems, and rollout plans.',
    outcome: 'Coming soon.',
    tools: ['Creative Direction', 'Branding', 'WIP'],
    theme: 'dark',
    tabColor: '#f6c945',
    tabInk: '#191816',
    accentTag: '#e4573d',
  },
]

export const explorations = [
  {
    id: 'E-01',
    kind: 'Essay',
    sticky: 'what connects it?',
    tapeClass: 'tape-yellow',
    date: 'Dec 2026',
    readTime: '2 min',
    tag: 'Reflection',
    title: 'So what connects all of this?',
    excerpt:
      "I've been exploring design, tech, math, entrepreneurship, and culture — and I'm okay with not picking just one yet.",
    body: [
      "Honestly, I'm still figuring that out. I've been exploring design, technology, mathematics, entrepreneurship, and culture, and for a while I thought I needed to pick one. Now I'm beginning to think the interesting part is somewhere in between them.",
      "I like understanding how things work, how people think, and then figuring out how to turn an idea into something real. Maybe that's technology. Maybe that's entrepreneurship. Maybe it's something I haven't discovered yet.",
      "I'm okay with not knowing yet. I'd rather keep exploring.",
    ],
    cardBg: '#faf3dc',
    accentBg: '#f6c945',
    rotate: '-1.8deg',
  },
  {
    id: 'E-02',
    kind: 'Note',
    sticky: 'building',
    tapeClass: 'tape-blue',
    date: 'Dec 2026',
    readTime: '1 min',
    tag: 'Side Quest',
    title: 'Building a phoenix (yes, really)',
    excerpt:
      'Building things just to see if I can — currently working on a phoenix because I like Harry Potter.',
    body: [
      "One of my favourite habits is starting projects before I fully know how I'm going to finish them.",
      'Right now that includes experimenting with building a phoenix — purely out of curiosity and love for Harry Potter.',
    ],
    cardBg: '#fffdf8',
    accentBg: '#b8ccf9',
    rotate: '1.7deg',
  },
  {
    id: 'E-03',
    kind: 'Note',
    sticky: 'art & roots',
    tapeClass: 'tape-mint',
    date: 'Nov 2026',
    readTime: '2 min',
    tag: 'Art History',
    title: 'Lost fondness for extinct South Asian art forms',
    excerpt:
      'Exploring Indian art, culture, and forgotten visual traditions — and what they teach us about storytelling today.',
    body: [
      'I have a quiet obsession with Indian art, craft, and culture — especially the South Asian visual traditions that rarely show up in modern digital design feeds.',
      'Studying where visual languages came from sharpens how you build new ones.',
    ],
    cardBg: '#fffdf8',
    accentBg: '#9cdbb2',
    rotate: '-1.4deg',
  },
  {
    id: 'E-04',
    kind: 'Note',
    sticky: 'ai × design',
    tapeClass: 'tape-blue',
    date: 'Nov 2026',
    readTime: '2 min',
    tag: 'Tech',
    title: 'Learning to vibe-code into design thinking',
    excerpt:
      'Figuring out what I actually want to do with AI — pairing code experiments directly with creative curiosity.',
    body: [
      "Trying to build my own website and incorporate vibe-coding into design thinking has been half chaotic, half magic.",
      'The real goal is never using tech for its own sake — it is learning how to turn ideas into real things that serve the people around them.',
    ],
    cardBg: '#eef4ff',
    accentBg: '#2563eb',
    rotate: '2.1deg',
  },
  {
    id: 'E-05',
    kind: 'Essay',
    sticky: 'mindset',
    tapeClass: 'tape-yellow',
    date: 'Oct 2026',
    readTime: '3 min',
    tag: 'Philosophy',
    title: 'In Delusional Optimism we trust',
    excerpt:
      'Believing you can probably figure something out — even when you have no business thinking you can.',
    body: [
      "If there's one thing I love more than almost anything else, it's being delusional∞ ambitious enough to believe I can figure something out, even when I have absolutely no business thinking I can.",
      "From applying to dream programs and exploring universities to waking up at 4 am (even though I hate alarms), delusional optimism has gotten me into rooms I'd never have entered otherwise.",
    ],
    cardBg: '#191816',
    dark: true,
    accentBg: '#e4573d',
    rotate: '-1.6deg',
  },
  {
    id: 'E-06',
    kind: 'Note',
    sticky: 'off-hours',
    tapeClass: 'tape-mint',
    date: 'Sep 2026',
    readTime: '1 min',
    tag: 'Life',
    title: 'Rock recs, Gilmore Girls & badminton',
    excerpt:
      'Currently looking for great rock music recommendations — also deeply invested in weekend badminton and evening swims.',
    body: [
      'When I am not sketching, studying math, or making fest graphics, I am usually sipping coffee, watching Gilmore Girls, swimming in the evening, or hunting for good rock music.',
      'Got a great track recommendation? Send it over through Contact.',
    ],
    cardBg: '#fffdf8',
    accentBg: '#f6c945',
    rotate: '1.2deg',
  },
]

export const skillGroups = [
  {
    group: 'Design & Tools',
    color: '#f6c945',
    items: ['Figma', 'Procreate', 'Kittl', 'Affinity', 'Adobe', 'Graphic Design', 'Visual Branding', 'UI/UX'],
  },
  {
    group: 'Tech & Math',
    color: '#b8ccf9',
    items: ['Python Simulation', 'Java', 'Cryptography', 'Probability', 'Linear Algebra', 'Calculus'],
  },
  {
    group: 'Content & Leadership',
    color: '#9cdbb2',
    items: ['Copywriting', 'Editorial Writing', 'Video Editing', 'Storytelling', 'Public Speaking', 'Event Management'],
  },
]

export const experience = [
  {
    id: 'lodha',
    period: 'MAY 2026 — PRESENT',
    role: 'Student Researcher',
    company: 'Lodha Genius Programme',
    subtitle: '2026 Cohort (Fully Funded | 1.8% Acceptance Rate)',
    dotColor: '#2563eb',
    photoLabel: 'add lodha photo',
    photoUrl: '/images/lodha-campus.jpg',
    photoPortrait: true,
    photoCaption: 'lgp 2026',
    summary:
      'Selected to the highly competitive Lodha Genius Programme, specializing in Applied Mathematics.',
    bullets: [
      'Completed undergraduate-level courses in Cryptography, Complexity Theory, Probability, Linear Algebra, Calculus, and Numerical Integration.',
      'Engaged in Great Ideas Seminars and lectures by world-renowned scholars, including Indian test pilot Shubhanshu Shukla, Indian researcher Anurag Agarwal, and Shankar Balasubramanian.',
      'Used Python for academic writing and research assignments.',
    ],
  },
  {
    id: 'liminal',
    period: '2026 — PRESENT',
    role: "Founder's Office Intern",
    company: 'Liminal Math',
    subtitle: 'Olympiad Mathematics Ecosystem',
    dotColor: '#f6c945',
    photoLabel: 'add liminal photo',
    photoUrl: null,
    summary:
      "Worked closely with the founding team on student outreach, parent engagement, and expanding the organisation's Olympiad mathematics ecosystem.",
    bullets: [
      'Contributed to ideation and development of intellectual property (IP), exploring new content formats and educational initiatives.',
      'Researched growth strategies to reach students interested in advanced math, Olympiad preparation, and early research exposure.',
    ],
  },
  {
    id: 'aquaterra-marketing',
    period: 'MAR 2026 — JUN 2026',
    role: 'Marketing Core Intern',
    company: 'Aquaterra',
    subtitle: 'Campaigns & Experiential Pop-ups',
    dotColor: '#9cdbb2',
    photoLabel: 'add marketing photo',
    photoUrl: null,
    summary:
      'Contributed to marketing and promotional initiatives for Aquaterra and its events.',
    bullets: [
      'Worked on developing an experiential pop-up idea with a team of 6 people.',
      'Helped build creative campaigns, communication, outreach, and execution strategies to grow audience engagement.',
    ],
  },
  {
    id: 'aquaterra-design',
    period: 'OCT 2025 — PRESENT',
    role: 'Design Team',
    company: 'Aquaterra',
    subtitle: 'Visual Identity & Social Creatives',
    dotColor: '#1f8a54',
    photoLabel: 'add design photo',
    photoUrl: null,
    summary:
      'Contributed to the visual identity and creative communication of Aquaterra.',
    bullets: [
      'Designed promotional creatives and visual content for campaigns, initiatives, and events posted consistently on Instagram.',
      'Collaborated with a team of 10 people to translate ideas into engaging visual material.',
    ],
  },
  {
    id: 'roots',
    period: 'JAN 2026 — JUN 2026',
    role: "Founder's Office Intern",
    company: 'ROOTS',
    subtitle: 'Strategy, Merch & Web Elements',
    dotColor: '#e4573d',
    photoLabel: 'add roots photo',
    photoUrl: null,
    summary:
      "Worked closely with the founder's office team of 7 on planning, coordination, and execution in a fast-paced entrepreneurial environment.",
    bullets: [
      'Assisted with developing ideas and managing tasks across different stages of projects.',
      'Gained hands-on experience in merchandising, customer psychology, and designing website elements and t-shirts.',
    ],
  },
  {
    id: 'decoded-ferment',
    period: 'AUG 2026 — DEC 2026',
    role: 'Outreach, Research & Branding',
    company: 'Decoded Podcast · FERMENT',
    subtitle: 'Content, Social Insights & Math Outreach',
    dotColor: '#b8ccf9',
    photoLabel: 'add event / podcast photo',
    photoUrl: null,
    summary:
      'Episode research and social media branding for Decoded Podcast, plus student outreach expanding accessible mathematics learning resources at FERMENT.',
    bullets: [],
  },
]

export const leadership = [
  { role: 'President', org: 'Future Forward Club (2026–27)' },
  { role: 'Design Head', org: 'PRfect PR Club · 30k+ monthly reach' },
  { role: 'Design Head', org: 'Mind Matters (M2) Psychology Club' },
  { role: 'Vice Captain', org: 'St. Michael House · 200+ students' },
  { role: 'Chief Editor', org: 'School Magazine (2023–24)' },
  { role: 'School Representative', org: 'Inter-school events across Kolkata' },
]

export const awards = [
  '1st Place — Concord’24, Multimedia Videography',
  '1st Place — Calcutta Youth Meet, Short Film Making',
  "1st Place — Vinijay Commerce Fest'25, Shark Tank",
  "Immerse Education Essay Competition'26 — Scholarship Awardee",
  'Best Speaker — Youth Parliament (LCE), Education Minister',
  'High Commendation — SAMUN’24, UNSC',
  '3rd Place — Concord’26, Graphic Design & Videography',
  '3rd Place — Confluence’26, Digital Art',
  "3rd Place — JacologiQ'26, Cybersecurity",
  "2nd Place — SIP Abacus'24, Regionals (East India)",
]

export const socials = [
  {
    label: 'LinkedIn',
    id: 'linkedin',
    href: 'https://www.linkedin.com/in/soujanya-banik',
    bg: '#2563eb',
    ink: '#fffdf8',
  },
  {
    label: 'Instagram',
    id: 'instagram',
    href: 'https://www.instagram.com/studiobanik',
    bg: '#ee6396',
    ink: '#191816',
  },
  {
    label: 'Pinterest',
    id: 'pinterest',
    href: 'https://pin.it/1oAIizyKR',
    bg: '#e4573d',
    ink: '#fffdf8',
  },
  {
    label: 'Email',
    id: 'email',
    href: `mailto:${profile.email}`,
    bg: '#f6c945',
    ink: '#191816',
  },
]
