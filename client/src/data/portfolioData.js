export const PROFILE = {
  name: 'Oshan Vijayvargiya',
  firstName: 'Oshan',
  brandHandle: 'Oshan Vijayvargiya',
  avatar: '/oshan-profile.jpg',
  location: 'Bhopal, India',
  whatsappUrl: 'https://wa.me/919713696555',
  role: 'Aspiring Full-Stack Web Developer',
  subRole: 'CSE Student · MERN Stack · REST APIs · Three.js · Gemini AI',
  availability: 'Open for Full-Stack Opportunities',
  heroGreeting: "Hi all, I'm Oshan",
  heroIntro:
    'A Computer Science and Engineering student from Bhopal, India, passionate about transforming ideas into functional, interactive, and visually appealing full-stack websites using React.js, Node.js, Express.js, MongoDB, and MySQL.',
  aboutParagraphs: [
    "Hi, I'm Oshan Vijayvargiya, a Computer Science and Engineering student from Bhopal, India, with a strong interest in web development, modern technologies, and building digital experiences.",
    "I'm an aspiring Full-Stack Web Developer who enjoys transforming ideas into functional, interactive, and visually appealing websites. I love exploring new technologies, experimenting with AI-powered tools, and finding creative solutions to real-world problems.",
    "My technical journey includes working with HTML, CSS, JavaScript, React.js, Node.js, Express.js, and REST APIs. I've built AI-powered applications, interactive web platforms, and software development tools focused on practical problem-solving and real user value.",
  ],
  objective:
    'My objective is to become a skilled Full-Stack Web Developer by continuously learning, building real-world projects, and collaborating with innovative startups, businesses, and creative teams to build scalable, user-friendly digital solutions.',
  socials: [
    {
      label: 'GitHub',
      url: 'https://github.com/oshanvijayvargiya-crypto',
      handle: '@oshanvijayvargiya-crypto',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/oshin-vijayvargiya-4b4356375',
      handle: 'oshin-vijayvargiya',
    },
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/theonlyoshan.vj?fqnt=MTJ3dW82dGNnMzRxdA==',
      handle: '@theonlyoshan.vj',
    },
  ],
};

export const WHAT_I_DO = {
  tagline: 'FULL STACK WEB DEVELOPER WHO LOVES BUILDING INTERACTIVE & SCALABLE PRODUCTS',
  bullets: [
    'Develop highly interactive Front-end / User Interfaces with React.js, Three.js & scroll-driven motion',
    'Architect REST APIs, CRUD operations, and secure JWT User Authentication with Node.js & Express.js',
    'Model data across MongoDB & MySQL and integrate intelligent features with Google Gemini API',
  ],
};

export const PROFICIENCY_BARS = [
  { label: 'Frontend / UI & Animations (React, CSS3, Three.js)', level: 90 },
  { label: 'Backend & REST APIs (Node.js, Express.js, JWT)', level: 82 },
  { label: 'Databases & AI Integration (MongoDB, MySQL, Gemini API)', level: 80 },
];

export const EDUCATION_INFO = [
  {
    degree: 'Computer Science & Engineering (CSE)',
    institution: 'Bhopal, Madhya Pradesh, India',
    period: 'Current — Student & Full-Stack Builder',
    summary:
      'Focused on full-stack web engineering, data structures, relational & NoSQL databases, REST API design, and modern AI web integrations.',
    highlights: [
      'Shipped 6+ live production web apps deployed on Vercel',
      'Hands-on builder in MERN stack, MySQL, JWT auth & Google Gemini API',
    ],
  },
];

export const TECH_CATEGORIES = [
  {
    category: 'Frontend',
    accent: '#ff6b1a',
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Three.js', 'GSAP ScrollTrigger'],
  },
  {
    category: 'Backend & APIs',
    accent: '#ff922b',
    items: ['Node.js', 'Express.js', 'REST APIs', 'CRUD Operations', 'JWT', 'User Authentication'],
  },
  {
    category: 'Databases',
    accent: '#ffa94d',
    items: ['MongoDB', 'Mongoose ODM', 'MySQL', 'Schema Modeling'],
  },
  {
    category: 'AI & Tools',
    accent: '#fb923c',
    items: ['Google Gemini API', 'Git', 'GitHub', 'VS Code', 'Vercel'],
  },
];

// Ordered with the two Hotel websites at the top, followed by Last-Minute Life Saver & others
export const FALLBACK_PROJECTS = [
  {
    _id: 'seed-1',
    slug: 'crescent-the-fern',
    title: 'Crescent The Fern, Budhni',
    tagline: 'Refined Hospitality & Property Showcase',
    description:
      'A clean, editorial luxury hotel web experience for Crescent The Fern on NH 46, Budhni — showcasing architectural spaces, amenities, dining, meetings, property tours, and direct stay booking.',
    category: 'Hospitality & Booking UI',
    liveUrl: 'https://oshanwebcrescent.vercel.app/',
    repoUrl: 'https://github.com/oshanvijayvargiya-crypto',
    image: '/projects/crescent-fern.png',
    accentColor: '#ffa94d',
    techStack: ['React.js', 'HTML5', 'CSS3', 'JavaScript'],
    highlights: [
      'Minimalist daylight architectural layout with geometric gold accents',
      'Spaces, Amenities, Dining, Meetings & Gallery navigation',
      'Interactive stay booking CTA and property tour entry points',
    ],
  },
  {
    _id: 'seed-2',
    slug: 'udai-vilas-hotel',
    title: 'Udai Vilas Hotel & Suites',
    tagline: 'Luxury Stays & Room Discovery Platform',
    description:
      'An atmospheric dusk-themed boutique hotel website for Hotel Udai Vilas, Shahganj featuring editorial serif display typography, multi-language selector, and an integrated stay preference & date search bar.',
    category: 'Hospitality & Booking UI',
    liveUrl: 'https://uday-vilas-hotel.vercel.app/',
    repoUrl: 'https://github.com/oshanvijayvargiya-crypto',
    image: '/projects/udai-vilas.png',
    accentColor: '#ff8c24',
    techStack: ['React.js', 'JavaScript', 'CSS3', 'HTML5'],
    highlights: [
      'Floating check-in / check-out / guest filter booking bar',
      'Editorial serif & clean sans-serif typographic hierarchy',
      'Curated Rooms, Experiences, and Gallery exploration',
    ],
  },
  {
    _id: 'seed-3',
    slug: 'last-min-life-saver',
    title: 'Last-Minute Life Saver',
    tagline: 'AI Productivity Companion — Never Miss a Deadline',
    description:
      'An intelligent AI productivity companion powered by Google Gemini AI that organizes your schedule, prioritizes tasks automatically with a priority pipeline, tracks habit streaks, and syncs calendar events with Google OAuth.',
    category: 'AI & Productivity',
    liveUrl: 'https://last-min-life-saver.vercel.app/',
    repoUrl: 'https://github.com/oshanvijayvargiya-crypto',
    image: '/projects/last-min-life-saver.jpg',
    accentColor: '#ff6b1a',
    techStack: ['React.js', 'Google Gemini API', 'Node.js', 'Express.js', 'Google OAuth'],
    highlights: [
      'Today’s Focus tracker, Habit Flame streak counter & Priority Pipeline UI',
      'Google Gemini AI coaching & smart task prioritization',
      'Secure Google OAuth login & quick test-drive demo mode',
    ],
  },
  {
    _id: 'seed-4',
    slug: 'codeinsight',
    title: 'CodeInsight',
    tagline: 'Software Code Quality Analysis Platform',
    description:
      'A high-contrast developer SaaS platform built to analyze JavaScript, Python, and Java code for bugs, security risks, code smells, and complexity in seconds, featuring an interactive live scan dashboard and quality scoring UI.',
    category: 'Developer Tool / SaaS',
    liveUrl: 'https://software-code-quality-analysis.vercel.app/',
    repoUrl: 'https://github.com/oshanvijayvargiya-crypto',
    image: '/projects/codeinsight.png',
    accentColor: '#ff7b29',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT'],
    highlights: [
      'Real-time Code Scan HUD with Critical, Warning & Code Smells breakdown',
      'Multi-language analysis support (JavaScript, Python, Java)',
      'Dark futuristic neon UI with interactive dashboard workflow',
    ],
  },
  {
    _id: 'seed-5',
    slug: 'votemitra',
    title: 'VoteMitra',
    tagline: "India's Election Education Assistant",
    description:
      'An AI-powered civic education web application helping citizens understand democratic rights, explore election timelines, review statistics, and interact with an intelligent election guide.',
    category: 'AI & Civic Tech',
    liveUrl: 'https://vote-mitra.vercel.app/',
    repoUrl: 'https://github.com/oshanvijayvargiya-crypto',
    image: '/projects/votemitra.png',
    accentColor: '#ff922b',
    techStack: ['React.js', 'Google Gemini API', 'Node.js', 'Express.js', 'CSS3'],
    highlights: [
      'Interactive Ask VoteMitra AI assistant powered by Google Gemini',
      'Dedicated Election Timeline, Voter Registration & Statistics views',
      'Custom geometric hex-grid visual identity',
    ],
  },
  {
    _id: 'seed-6',
    slug: 'stranger-things-store',
    title: 'Stranger Things Pop-Up',
    tagline: 'Immersive Neon E-Commerce & Event Experience',
    description:
      'A bold, atmospheric pop-up event and merchandise showcase inspired by Hawkins — combining retro synth-era typography, city finder interactions, galleries, and an immersive dark aesthetic.',
    category: 'Interactive Brand / E-Commerce',
    liveUrl: 'https://stranger-things-pi.vercel.app/',
    repoUrl: 'https://github.com/oshanvijayvargiya-crypto',
    image: '/projects/stranger-things.png',
    accentColor: '#ff6b1a',
    techStack: ['React.js', 'JavaScript', 'CSS3', 'Responsive UI'],
    highlights: [
      'Cinema-grade glow typography and Upside-Down split artwork framing',
      'Highlights, Locations, FAQ, Reviews, and Merch Store navigation',
      'High-impact micro-interactions and responsive layout',
    ],
  },
];
