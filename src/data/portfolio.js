// Edit this file to personalize the portfolio. Keep unknown details as placeholders until confirmed.
export const profile = {
  name: 'Mubarik Detamo Lire',
  shortName: 'Mubarik',
  title: 'Software Engineering Student | Web Developer | Building Practical Digital Products',
  headline: 'I Build Practical Digital Solutions That Solve Real Problems.',
  supportingMessage:
    "I'm a Software Engineering student and web developer passionate about turning ideas into useful digital products. I focus on understanding real problems, designing thoughtful solutions, and building applications that make work easier.",
  positioning:
    'a third-year Software Engineering student at Wachemo University building practical, accessible, and reliable digital products.',
  intro:
    'Turning ideas into useful, accessible, and reliable digital products through software engineering, thoughtful design, and problem-solving.',
  email: 'mubidet@gmail.com',
  contactSubject: 'Project enquiry from your portfolio',
  location: 'Wachemo University · Ethiopia',
  locationUrl: 'https://maps.app.goo.gl/i1Cxx9oSGNRXeRNx5',
  photo: '/profile.webp',
  photoAlt: 'Portrait of Mubarik Detamo Lire smiling, wearing a grey sweatshirt over a collared shirt',
  github: 'https://github.com/Mubi-code',
  linkedin: 'https://www.linkedin.com/in/developer-mubarik-detamo/',
  cvUrl: '', // Add '/Mubarik-Detamo-CV.pdf' to public/ and set this path when ready.
};

// Skills organized by category without arbitrary percentage bars.
export const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Building responsive, accessible, and user-friendly interfaces.',
    items: [
      { name: 'HTML5', note: 'Semantic markup & accessibility' },
      { name: 'CSS3', note: 'Grid, Flexbox & responsive layouts' },
      { name: 'JavaScript', note: 'Interactive UI & DOM logic' },
      { name: 'React', note: 'Component-based web apps' },
      { name: 'Tailwind CSS', note: 'Utility-first styling' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'Application logic, APIs, and server-side workflows.',
    items: [
      { name: 'PHP', note: 'Server-side logic & auth (CampusHub)' },
      { name: 'Python', note: 'Backend scripting & APIs' },
      { name: 'FastAPI', note: 'REST APIs & audio processing backend' },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    description: 'Relational data modeling and structured storage.',
    items: [
      { name: 'MySQL', note: '33-table schema design (CampusHub)' },
      { name: 'SQL', note: 'Queries, joins & data integrity' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Workflow',
    description: 'Version control, build tools, and deployment.',
    items: [
      { name: 'Git & GitHub', note: 'Version control & collaboration' },
      { name: 'Vite', note: 'Modern frontend build tooling' },
      { name: 'VS Code & Vercel', note: 'Development & static/SPA deployment' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Emerging Tech',
    description: 'Integrating AI APIs responsibly to solve specific problems.',
    items: [
      { name: 'AI API Integration', note: 'Groq Whisper large-v3' },
      { name: 'Audio & Text Workflows', note: 'FFmpeg preprocessing & formatting' },
    ],
  },
];

export const projects = [
  {
    number: '01',
    name: 'CampusHub',
    category: 'University Management / Full-Stack Web Application',
    status: 'Completed (Academic Project)',
    description:
      'A full-stack web portal designed for the Software Engineering Department at Wachemo University, featuring role-based access for students, instructors, the head of department, and administrators.',
    type: 'Full-stack project',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    image: '/projects/campushub-login.webp',
    imageAlt:
      'Screenshot of the CampusHub sign-in page: a dark teal panel listing the portal features beside a white sign-in form',
    extraImages: [
      { href: '/projects/campushub-student-portal.webp', label: 'Student portal' },
      { href: '/projects/campushub-admin-portal.webp', label: 'Admin portal' },
    ],
    repo: 'https://github.com/Mubi-code/CampusHub',
    demo: '', // PHP + MySQL backend not hosted on Vercel
    caseStudy: {
      overview:
        'CampusHub is a university-oriented web platform built to centralize department communication, academic resources, timetables, and project showcases for a university department.',
      problem:
        'Academic announcements, course materials, and schedules are often scattered across messaging groups and notice boards, leading to missed updates and timetable conflicts.',
      targetUsers: 'Students, Instructors, Heads of Department, and University Administrators.',
      solution:
        'A centralized role-based portal where each user role gets tailored workflows—announcements, a resource library, timetable management with conflict checking, and a student project showcase.',
      keyFeatures: [
        'Role-based authentication and authorization (Student, Instructor, HoD, Admin)',
        'Department announcements and resource library',
        'Timetable management with conflict checking',
        'Student project showcase',
      ],
      architecture:
        'Server-rendered PHP application backed by a 33-table relational MySQL database, with HTML/CSS/JavaScript on the frontend.',
      challenges:
        'Designing a normalized 33-table schema and enforcing clean role-based access control across four distinct user types.',
      contribution:
        'Designed the database schema, implemented PHP authentication and role-based routing, and built the frontend portal interfaces.',
      lessons:
        'Gained practical experience in relational database design, session security, and structuring multi-role web applications. (Note: Built for a university context; not officially deployed by Wachemo University.)',
    },
  },
  {
    number: '02',
    name: 'Amharic Transcription Assistant',
    category: 'AI-Powered Audio Transcription Application',
    status: 'Implemented Core Workflow',
    description:
      'An AI-powered application designed to help Amharic transcription workers convert audio into cleaner, better-formatted text using FastAPI, Vite, FFmpeg, and Groq Whisper large-v3.',
    type: 'AI-powered web app',
    stack: ['Python', 'FastAPI', 'Vite', 'Groq Whisper large-v3', 'FFmpeg'],
    image: '/projects/amharic-transcription-project-screenshot.png',
    imageAlt: 'Screenshot of the Amharic Transcription Assistant web interface showing audio upload and transcription output',
    repo: '', // Add repository URL when public
    demo: '',
    caseStudy: {
      overview:
        'A specialized transcription workflow tool built to reduce manual effort for Amharic transcriptionists by automating audio preprocessing and speech-to-text generation.',
      problem:
        'Amharic audio transcription is time-consuming, and raw speech-to-text outputs often lack proper punctuation, formatting, and noise handling.',
      targetUsers: 'Amharic transcription workers, researchers, and content creators.',
      solution:
        'A FastAPI backend that preprocesses uploaded audio with FFmpeg, transcribes speech using Groq Whisper large-v3, and applies formatting and punctuation improvements, paired with a Vite frontend.',
      keyFeatures: [
        'Audio preprocessing pipeline using FFmpeg',
        'Amharic speech-to-text via Groq Whisper large-v3',
        'Text formatting and punctuation improvement',
        'Structured error handling for audio uploads and API calls',
      ],
      architecture:
        'Decoupled Vite frontend communicating with a Python FastAPI backend that orchestrates FFmpeg audio normalization and Groq Whisper API inference.',
      challenges:
        'Handling varied audio formats and ensuring reliable error feedback when processing larger audio files.',
      contribution:
        'Built the FastAPI audio processing pipeline, integrated Groq Whisper large-v3, and created the Vite user interface.',
      lessons:
        'Learned how to combine traditional media tools (FFmpeg) with modern AI inference APIs to solve a real local-language workflow problem.',
    },
  },
  {
    number: '03',
    name: 'LifeOS',
    category: 'Personal Productivity / Life Management Application',
    status: 'In Development',
    description:
      'A modular personal life-management platform for organizing tasks, goals, learning, schedules, and finances—featuring privacy-conscious AI with explicit module-by-module permissions.',
    type: 'Product in development',
    stack: ['React', 'Modular Architecture', 'Privacy-First AI'],
    image: '/projects/lifeos-concept.png',
    imageAlt: 'Concept illustration of LifeOS showing the planned modular personal productivity workspace (In Development)',
    repo: '',
    demo: '',
    caseStudy: {
      overview:
        'LifeOS is an ongoing product effort to unify personal productivity—tasks, goals, learning, calendar, and finances—into one calm, modular workspace.',
      problem:
        'Most productivity tools fragment personal data across separate apps, while AI assistants often demand broad, opaque access to all user information.',
      targetUsers: 'Students and individuals seeking organized, privacy-respecting personal management.',
      solution:
        'A modular system where each life domain is isolated, and an optional AI assistant operates under explicit, revocable module-by-module permissions.',
      keyFeatures: [
        'Modular task, goal, learning, calendar, and finance organization',
        'Explicit module-by-module AI permission controls (disabled by default)',
        'Minimum-necessary context rule: AI uses only authorized data and never invents missing info',
      ],
      architecture:
        'Modular frontend architecture with strict permission boundaries between data modules and the AI context layer.',
      challenges:
        'Designing a permission model that is both intuitive for users and strict enough to prevent unintended data leakage to AI prompts.',
      contribution:
        'Product design, modular system architecture, and privacy-first AI permission specification.',
      lessons:
        'Currently in active development; reinforcing the importance of privacy-by-design and clear boundaries in AI-assisted software.',
    },
  },
  {
    number: '04',
    name: 'Good Dog Club',
    category: 'Web Design / Frontend Development',
    status: 'Completed & Deployed',
    description:
      'A responsive, static landing page about thoughtful dog care and adoption readiness, featuring custom visual design, semantic HTML, accessibility features, and reduced-motion support.',
    type: 'Landing page',
    stack: ['HTML5', 'CSS3', 'CSS Grid & Flexbox', 'SVG', 'Responsive Design', 'Vercel'],
    image: '/projects/good-dog-club.webp',
    imageAlt:
      'Screenshot of the Good Dog Club website: a hero section with the headline "A good life starts with a good dog" beside a photo of five puppies',
    fullImage: '/projects/good-dog-club-full.webp',
    repo: '', // Private repository
    demo: 'https://good-dog-club.vercel.app/',
    caseStudy: {
      overview:
        'A responsive landing page focused on dog care and adoption readiness, built with clean semantic HTML and modern CSS without a build step.',
      problem:
        'Presenting educational pet-care content in a warm, trustworthy, and accessible layout across mobile and desktop screens.',
      targetUsers: 'Prospective dog adopters and pet owners.',
      solution:
        'Designed and implemented a responsive static site using CSS Grid and Flexbox, complete with a skip link, descriptive alt text, and prefers-reduced-motion support.',
      keyFeatures: [
        'Responsive layout using CSS Grid and Flexbox',
        'Semantic HTML5 with skip-navigation link',
        'Reduced-motion support and descriptive image alt text',
      ],
      architecture: 'Static HTML5 and CSS3 deployed directly on Vercel.',
      challenges: 'Balancing rich photography with fast loading and clean responsive typography.',
      contribution: 'End-to-end visual design, responsive CSS implementation, and Vercel deployment.',
      lessons: 'Strengthened design-to-code execution and accessibility fundamentals.',
    },
  },
  {
    number: '05',
    name: 'Apple Homepage Recreation',
    category: 'Frontend Practice / Interface Recreation',
    status: 'Learning Project',
    description:
      'A front-end recreation of an Apple product page, built with HTML and CSS to practice layout precision, typography, and visual hierarchy.',
    type: 'Frontend practice',
    stack: ['HTML', 'CSS'],
    image: '/projects/apple-homepage.webp',
    imageAlt:
      'Screenshot of the Rebuilding the Apple Homepage project: a black navigation bar above a MacBook Pro hero section with the headline "The best for the brightest."',
    fullImage: '/projects/apple-homepage-full.webp',
    repo: 'https://github.com/Mubi-code/Rebuilding-Apple-Home-Page',
    demo: '',
    caseStudy: {
      overview:
        'A dedicated frontend practice project recreating the Apple homepage layout to sharpen CSS positioning, spacing, and visual attention to detail.',
      problem:
        'Translating a high-polish commercial interface into clean, maintainable HTML and CSS from scratch.',
      targetUsers: 'Personal learning exercise.',
      solution:
        'Built the navigation bar and multiple product showcase sections using pure HTML and CSS.',
      keyFeatures: [
        'Multi-section product layout',
        'Navigation bar and hero typography',
      ],
      architecture: 'Static HTML and CSS.',
      challenges: 'Matching proportions, spacing, and alignment without relying on CSS frameworks.',
      contribution: 'Full HTML/CSS implementation as a learning exercise.',
      lessons:
        'Positioned clearly as a frontend learning project, not an original commercial product.',
    },
  },
];

export const journey = [
  {
    date: '2024 – 2028 (Expected)',
    title: 'B.Sc. in Software Engineering (In Progress)',
    place: 'Wachemo University · College of Engineering and Technology',
    text: 'Third-year Software Engineering student building foundations in algorithms, software architecture, databases, and full-stack web development.',
  },
  {
    date: '2026',
    title: 'CampusHub & AI Workflow Projects',
    place: 'Practical Project Development',
    text: 'Built CampusHub (33-table MySQL + PHP portal), the Amharic Transcription Assistant (FastAPI + Groq Whisper), and began designing LifeOS.',
  },
  {
    date: 'Ongoing',
    title: 'Continuous Learning & Collaboration',
    place: 'Personal Development',
    text: 'Expanding backend and React skills, refining accessibility and SEO practices, and seeking internships and real-world client projects.',
  },
];

export const services = {
  available: [
    [
      '01',
      'Web Application Development',
      'Building practical, responsive web applications for businesses, organizations, and startups.',
    ],
    [
      '02',
      'Frontend Development',
      'Creating accessible, responsive, and user-friendly web interfaces with HTML, CSS, JavaScript, React, and Tailwind CSS.',
    ],
    [
      '03',
      'Backend & Database Development',
      'Developing application logic, REST APIs, and relational MySQL database structures using PHP or Python (FastAPI).',
    ],
    [
      '04',
      'Website Development',
      'Building clean, fast, mobile-friendly websites for individuals, local businesses, and organizations.',
    ],
  ],
  developing: [
    [
      'AI-Powered Application Integration',
      'Integrating AI APIs (such as speech-to-text and structured workflows) into applications to solve specific user problems.',
    ],
  ],
};

export const navigation = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Journey', '#journey'],
  ['Contact', '#contact'],
];
