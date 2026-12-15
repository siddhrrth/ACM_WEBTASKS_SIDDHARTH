export interface ChapterMetric {
  index: string;
  value: string;
  label: string;
  detail: string;
}

export interface SigDomain {
  id: string;
  code: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  focusAreas: string[];
  activities: string[];
  verifiedProjects: {
    title: string;
    repoName?: string;
    repoUrl?: string;
    summary: string;
    isPlaceholder?: boolean;
  }[];
  leads: string[];
  howToJoin: string;
}

export interface ChapterEvent {
  id: string;
  index: string;
  title: string;
  category: string;
  status: 'Upcoming Cycle' | 'Completed';
  isPlaceholder?: boolean;
  year: string;
  dateLabel: string;
  format: string;
  audience: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  domain: string;
  stack: string;
  repoUrl?: string;
  liveUrl?: string;
  summary: string;
  status: 'Verified Repository' | 'Placeholder Slot';
}

export interface AchievementItem {
  id: string;
  index: string;
  year: string;
  domain: string;
  title: string;
  unit: string;
  summary: string;
}

export interface TeamMember {
  index: string;
  name: string;
  role: string;
  unit: string;
  category: 'Core' | 'Faculty' | 'Alumni';
  cohort?: string;
  bioPlaceholder: string;
}

export const CHAPTER_INFO = {
  name: 'ACM Student Chapter',
  institution: 'Amrita Vishwa Vidyapeetham',
  campus: 'Amritapuri Campus',
  location: 'Amritapuri, Kollam, Kerala, India',
  coordinates: '08°59′N 76°29′E',
  established: '2021',
  email: 'acmchapter@am.amrita.edu',
  joinPortalUrl: 'https://aseam.acm.org/join',
  existingPortalUrl: 'https://acm-amritapuri.vercel.app/',
  githubUrl: 'https://github.com/ACM-Amrita-Amritapuri',
  linkedinUrl: 'https://www.linkedin.com/company/acm-student-chapter-amrita-amritapuri/',
  instagramUrl: 'https://www.instagram.com/acm.amrita/',
  facebookUrl: 'https://www.facebook.com/acm.amrita',
};

export const CHAPTER_METRICS: ChapterMetric[] = [
  {
    index: '01',
    value: '100+',
    label: 'Projects shipped',
    detail: 'Student-built software, research prototypes, and campus utilities.',
  },
  {
    index: '02',
    value: '26',
    label: 'Events hosted',
    detail: 'Hackathons, bridge courses, summer schools, and hands-on workshops.',
  },
  {
    index: '03',
    value: '08',
    label: 'Hackathon awards',
    detail: 'National podium finishes including Smart India Hackathon & c0c0n CTFs.',
  },
  {
    index: '04',
    value: '08',
    label: 'Research papers',
    detail: 'Student-led technical inquiries extending from SIG experiments.',
  },
  {
    index: '05',
    value: '89+',
    label: 'Active members',
    detail: 'Peer learners, builders, and researchers across undergraduate cohorts.',
  },
];

export const SIG_DOMAINS: SigDomain[] = [
  {
    id: 'ai',
    code: 'SIG 01 / AI',
    name: 'Artificial Intelligence & ML',
    shortName: 'SIG AI',
    tagline: 'Machine learning foundations, applied intelligence, and research systems.',
    description:
      'SIG AI focuses on turning foundational machine learning theory into working, testable software and published research. Members move beyond static notebooks into model evaluation, multimodal pipelines, and applied AI systems.',
    focusAreas: ['ML Foundations', 'Applied AI & LLMs', 'Research Paper Reading', 'Multimodal Systems'],
    activities: [
      'Structured daily task submissions and peer code reviews via SIG-AI-HUB.',
      'Guided project sprints taking models from prototypes to reproducible repositories.',
      'Collaborative preparation for AI hackathons (including Hack the Plan winners).',
    ],
    verifiedProjects: [
      {
        title: 'OmniHubAI',
        repoName: 'ACM-Amrita-Amritapuri/OmniHubAI',
        repoUrl: 'https://github.com/ACM-Amrita-Amritapuri/OmniHubAI',
        summary:
          'Modular Python library offering diverse AI capabilities across text, image, audio, and video processing workflows.',
      },
      {
        title: 'SIG-AI-HUB & AIPulseX',
        repoName: 'ACM-Amrita-Amritapuri/SIG-AI-HUB',
        repoUrl: 'https://github.com/ACM-Amrita-Amritapuri/SIG-AI-HUB',
        summary:
          'Official chapter workspace and notebooks for structured daily learning cohorts and experimental ML explorations.',
      },
    ],
    leads: ['Punit (Treasurer & SIG AI Lead)', 'Mohith (AI Co-Lead)', 'Sanjay & Nishanth (Vice Chairs)'],
    howToJoin:
      'Start with the Bridge Course or complete the SIG AI onboarding task set in the chapter recruitment repository.',
  },
  {
    id: 'cyber',
    code: 'SIG 02 / CYBER',
    name: 'Cybersecurity',
    shortName: 'SIG Cyber',
    tagline: 'Offensive and defensive security through CTFs, labs, and forensic investigation.',
    description:
      'SIG Cyber builds practical security intuition through hands-on Capture The Flag challenges, web exploitation labs, reverse engineering, and defensive architecture workshops.',
    focusAreas: ['Capture The Flag (CTF)', 'Web Application Security', 'Digital Forensics', 'Security Labs'],
    activities: [
      'Weekly CTF practice labs covering cryptography, web security, pwn, and forensics.',
      'National competition squads—winners of Adversary CTF at c0c0n (2023) and Runner-up at Dome CTF (2022).',
      'Hands-on campus security awareness sessions and beginner security bootcamps.',
    ],
    verifiedProjects: [
      {
        title: '1st-Year-Recruitment Security Track',
        repoName: 'ACM-Amrita-Amritapuri/1st-Year-Recruitment',
        repoUrl: 'https://github.com/ACM-Amrita-Amritapuri/1st-Year-Recruitment',
        summary:
          'Entry-level computer science and security onboarding challenges built for incoming undergraduate cohorts.',
      },
      {
        title: 'CTF Writeup & Lab Archive [Placeholder]',
        summary:
          'Placeholder for curated public CTF writeups and challenge source files pending publication by SIG Cyber leads.',
        isPlaceholder: true,
      },
    ],
    leads: ['Semin (Cyber SIG Lead)', 'Poonguzhaly (Cyber Co-Lead)', 'Rajmohith & Tenisha (Core Members)'],
    howToJoin:
      'Attend the open security lab briefing and submit solutions to the introductory CTF onboarding challenges.',
  },
  {
    id: 'dev',
    code: 'SIG 03 / DEV',
    name: 'Web & App Development',
    shortName: 'SIG Web & App',
    tagline: 'Product-minded engineering for web platforms, mobile apps, and campus utilities.',
    description:
      'SIG Web & App bridges interface design and full-stack systems engineering. Members ship production software for the chapter, national hackathons, and campus workflows using modern web, backend, and mobile stacks.',
    focusAreas: ['Frontend Architecture', 'Backend APIs (Go / Node)', 'Mobile Engineering', 'Campus Tooling'],
    activities: [
      'Building and maintaining official chapter platforms, event portals (EvoLUMIN), and attendance systems.',
      'Full-stack product clinics covering TypeScript, React, REST services, and deployment workflows.',
      'Cross-SIG collaboration providing interfaces and infrastructure for chapter hackathons.',
    ],
    verifiedProjects: [
      {
        title: 'EvoLUMIN-2.0 Event Portal',
        repoName: 'ACM-Amrita-Amritapuri/EvoLUMIN-2.0',
        repoUrl: 'https://github.com/ACM-Amrita-Amritapuri/EvoLUMIN-2.0',
        summary:
          'Official web platform built for the EvoLUMIN national hackathon at Amritapuri.',
      },
      {
        title: 'ACM Attendance & Certificate Systems',
        repoName: 'ACM-Amrita-Amritapuri/ACM-Attendance-Management-System',
        repoUrl: 'https://github.com/ACM-Amrita-Amritapuri/ACM-Attendance-Management-System',
        summary:
          'Internal member attendance tracker paired with certificate verification (`certificate-auth`) and CMS tooling.',
      },
      {
        title: 'Seva App (Go + React)',
        repoName: 'ACM-Amrita-Amritapuri/Seva-app-frontend-react',
        repoUrl: 'https://github.com/ACM-Amrita-Amritapuri/Seva-app-frontend-react',
        summary:
          'Full-stack community utility pairing a React frontend with a Go backend service.',
      },
    ],
    leads: ['Sai Anand (Web Master)', 'Sreejith (Web & App Lead)', 'Meera (Co-Lead)', 'Anirudh (Core Member)'],
    howToJoin:
      'Pick a frontend or backend starter issue from the chapter GitHub organization or join the Bridge Course web track.',
  },
  {
    id: 'glitch',
    code: 'SIG 04 / GAME',
    name: 'SIG Glitch — Game Development',
    shortName: 'SIG Glitch',
    tagline: 'Interactive worlds, game mechanics, creative coding, and collaborative jams.',
    description:
      'SIG Glitch brings together programmers, technical artists, and designers to prototype interactive games and real-time simulations through structured game jams and engine workshops.',
    focusAreas: ['Unity & Game Engines', 'Systems & Mechanics Design', 'Creative Coding', 'Game Jams'],
    activities: [
      'Rapid-prototyping game jams emphasizing playable mechanics, shaders, and level iteration.',
      'Introductory workshops for students exploring real-time rendering and interactive storytelling.',
      'Cross-disciplinary sessions pairing engineering students with visual & audio design.',
    ],
    verifiedProjects: [
      {
        title: 'SIG Glitch Jam Showcase [Placeholder]',
        summary:
          'Placeholder for playable WebGL builds and jam postmortems to be linked from the chapter showcase archive.',
        isPlaceholder: true,
      },
    ],
    leads: ['Mounish (SIG Glitch Lead)'],
    howToJoin:
      'Join the next campus game jam or complete the SIG Glitch introductory prototype prompt.',
  },
  {
    id: 'cp',
    code: 'TRACK 05 / CP',
    name: 'Competitive Programming',
    shortName: 'Competitive Coding',
    tagline: 'Algorithmic problem solving, data structures, and ICPC regional readiness.',
    description:
      'Building on Amritapuri’s recognized ICPC legacy, the chapter supports algorithmic thinking, contest strategy, and structured data-structure mastery from first-year Bridge Courses through ICPC Asia-West regionals.',
    focusAreas: ['Algorithms & Complexity', 'Graph & DP Mastery', 'ICPC Team Preparation', 'Problem Solving'],
    activities: [
      'Foundational algorithmic tracks inside the annual First-Year Bridge Course.',
      'Team training supporting Amritapuri’s ICPC Asia-West regional finalists.',
      'Curated algorithm reference implementations maintained on GitHub.',
    ],
    verifiedProjects: [
      {
        title: 'AlgoVault',
        repoName: 'ACM-Amrita-Amritapuri/AlgoVault',
        repoUrl: 'https://github.com/ACM-Amrita-Amritapuri/AlgoVault',
        summary:
          'Curated Python library hosting core computer science algorithms for students preparing for contests and interviews.',
      },
    ],
    leads: ['Chapter Technical Mentors & Alumni ICPC Finalists'],
    howToJoin:
      'Enroll in the First-Year Bridge Course CP module or join weekly problem-solving sessions.',
  },
];

export const CHAPTER_EVENTS: ChapterEvent[] = [
  {
    id: 'upcoming-bridge',
    index: 'UP-01',
    title: 'First-Year Bridge Course — Next Cohort',
    category: 'Foundation Program',
    status: 'Upcoming Cycle',
    isPlaceholder: true,
    year: 'Upcoming',
    dateLabel: 'Dates TBD (Placeholder — Next Academic Intake)',
    format: 'Multi-week hybrid theory + lab sessions',
    audience: 'Incoming first-year engineering students',
    summary:
      'Recurring onboarding program helping new Amritapuri undergraduates transition into university computer science across AI, Cybersecurity, Competitive Programming, and Web Development.',
    highlights: [
      'Guided mentorship from SIG Leads and Core Committee',
      'Hands-on starter tasks across all four SIG tracks',
      'Schedule and registration link to be announced by the chapter',
    ],
    tags: ['Artificial Intelligence', 'Cybersecurity', 'Competitive Programming', 'Web Dev'],
  },
  {
    id: 'upcoming-sig-open-lab',
    index: 'UP-02',
    title: 'SIG Open Lab & Project Sprint Briefing',
    category: 'Community Session',
    status: 'Upcoming Cycle',
    isPlaceholder: true,
    year: 'Upcoming',
    dateLabel: 'Schedule TBD (Placeholder — Semester Cycle)',
    format: 'On-campus collaborative session',
    audience: 'Amritapuri students (all years)',
    summary:
      'Semester kickoff introducing active project tracks, GitHub contribution workflows, and recruitment tasks across SIG AI, Cyber, Web & App, and Glitch.',
    highlights: [
      'Live walkthrough of current repositories and SIG hubs',
      'Meet the 15-member Core Committee and SIG Leads',
      'Confirmed room and time slot pending semester calendar',
    ],
    tags: ['Open House', 'All SIGs', 'Onboarding'],
  },
  {
    id: 'upcoming-evolumin',
    index: 'UP-03',
    title: 'EvoLUMIN — Next Hackathon Edition',
    category: 'National Tech Hackathon',
    status: 'Upcoming Cycle',
    isPlaceholder: true,
    year: 'Upcoming',
    dateLabel: 'Dates TBD (Placeholder — Annual Flagship)',
    format: '36-hour offline finale at Amritapuri',
    audience: 'Student builders across India',
    summary:
      'Annual national innovation hackathon organized at Amritapuri Campus. Exact dates, problem statements, and registration timeline for the next edition are pending official announcement.',
    highlights: [
      'Built on the legacy of 250+ registered teams in the 2024 edition',
      'Focused on real-world engineering tracks and mentorship',
      'Official dates and prize pool will replace this placeholder when announced',
    ],
    tags: ['Hackathon', 'National', 'Placeholder'],
  },
  {
    id: 'olabs-2025',
    index: '01',
    title: 'OLabs Hackathon',
    category: 'National Education Hackathon',
    status: 'Completed',
    year: '2025',
    dateLabel: '28 February – 1 March 2025',
    format: '36-hour offline finale',
    audience: 'Students & industry professionals',
    summary:
      'A national hackathon focused on reimagining virtual science and engineering education through practical, scalable technology for the OLabs learning platform.',
    highlights: [
      'Multi-domain challenge spanning AI, Cybersecurity, VR/AR, Data Science, IoT, and LLMs',
      '36-hour intensive offline build hosted at Amritapuri',
    ],
    tags: ['AI', 'Cybersecurity', 'VR / AR', 'Data Science', 'IoT', 'LLMs'],
  },
  {
    id: 'summer-school-2025',
    index: '02',
    title: 'ACM Summer School',
    category: 'Technology Outreach Program',
    status: 'Completed',
    year: '2025',
    dateLabel: 'Summer 2025',
    format: 'Immersive hands-on program',
    audience: 'Young technology learners',
    summary:
      'A beginner-friendly technology outreach program built around learning by doing, connecting young learners with mentors, and exploring modern computing disciplines.',
    highlights: [
      'Five interdisciplinary modules: AI & ML, Cybersecurity, Web & App, Game Dev, Robotics & Aerospace',
      'Hands-on project showcases guided by ACM Amritapuri mentors',
    ],
    tags: ['AI & ML', 'Cybersecurity', 'Web & App', 'Game Development', 'Robotics'],
  },
  {
    id: 'evolumin-2024',
    index: '03',
    title: 'EvoLUMIN',
    category: 'National Tech Hackathon',
    status: 'Completed',
    year: '2024',
    dateLabel: '26 – 27 October 2024',
    format: '36-hour grand finale',
    audience: 'Students across India',
    summary:
      'A national innovation challenge centered on high-impact societal problems. Over 250 teams registered, 65 ideas were shortlisted, and 25 finalist teams converged at Amritapuri.',
    highlights: [
      '250+ teams registered nationwide; 65 idea submissions; 25 offline finalist teams',
      'Core tracks: Healthcare, Agriculture, and Sustainable Development',
    ],
    tags: ['Healthcare', 'Agriculture', 'Sustainable Development'],
  },
  {
    id: 'bridge-course-2024',
    index: '04',
    title: 'First-Year Bridge Course',
    category: 'First-Year Foundation Program',
    status: 'Completed',
    year: '2024',
    dateLabel: '2024 (Two-month program)',
    format: 'Theory + practical sessions',
    audience: 'First-year engineering students',
    summary:
      'A guided two-month transition from school to college engineering that helped incoming students build core programming confidence and choose their SIG direction.',
    highlights: [
      'Covered Artificial Intelligence, Cybersecurity, Competitive Programming, and Web Development',
      'Combined structured lectures with mentored coding labs',
    ],
    tags: ['AI', 'Cybersecurity', 'Competitive Programming', 'Web Development'],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'omnihubai',
    title: 'OmniHubAI',
    domain: 'SIG AI',
    stack: 'Python',
    repoUrl: 'https://github.com/ACM-Amrita-Amritapuri/OmniHubAI',
    summary:
      'A modular library offering diverse AI functionalities for text, image, audio, and video processing workflows.',
    status: 'Verified Repository',
  },
  {
    id: 'algovault',
    title: 'AlgoVault',
    domain: 'Competitive Coding',
    stack: 'Python',
    repoUrl: 'https://github.com/ACM-Amrita-Amritapuri/AlgoVault',
    summary:
      'Curated open-source library of fundamental computer science algorithms for students, developers, and contest prep.',
    status: 'Verified Repository',
  },
  {
    id: 'evolumin-portal',
    title: 'EvoLUMIN 2.0 Web Platform',
    domain: 'SIG Web & App',
    stack: 'JavaScript',
    repoUrl: 'https://github.com/ACM-Amrita-Amritapuri/EvoLUMIN-2.0',
    liveUrl: 'https://evo-lumin-2-0.vercel.app',
    summary:
      'Event portal engineered by chapter web developers to manage national hackathon tracks, registrations, and updates.',
    status: 'Verified Repository',
  },
  {
    id: 'attendance-system',
    title: 'ACM Attendance Management System',
    domain: 'SIG Web & App',
    stack: 'Web / Internal Tool',
    repoUrl: 'https://github.com/ACM-Amrita-Amritapuri/ACM-Attendance-Management-System',
    summary:
      'Chapter operations utility built to track member participation across workshops, labs, and general sessions.',
    status: 'Verified Repository',
  },
  {
    id: 'seva-app',
    title: 'Seva App',
    domain: 'SIG Web & App',
    stack: 'Go + React',
    repoUrl: 'https://github.com/ACM-Amrita-Amritapuri/Seva-app-frontend-react',
    summary:
      'Full-stack service application pairing a React client interface with a Go backend service.',
    status: 'Verified Repository',
  },
  {
    id: 'sig-ai-hub',
    title: 'SIG-AI-HUB',
    domain: 'SIG AI',
    stack: 'Jupyter Notebook',
    repoUrl: 'https://github.com/ACM-Amrita-Amritapuri/SIG-AI-HUB',
    summary:
      'Central chapter repository for daily AI task submissions, peer learning exercises, and cohort tracking.',
    status: 'Verified Repository',
  },
];

export const CHAPTER_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'acm-india-award',
    index: '01',
    year: 'Chapter Honor',
    domain: 'INSTITUTIONAL RECOGNITION',
    title: 'ACM India Outstanding Chapter Activities Award',
    unit: 'ACM Amritapuri Chapter',
    summary:
      'Recognized nationally by ACM India for sustained student engagement, technical outreach, and chapter programming.',
  },
  {
    id: 'c0c0n-2023',
    index: '02',
    year: '2023',
    domain: 'CYBERSECURITY',
    title: 'Adversary CTF Winners at c0c0n',
    unit: 'SIG Cyber',
    summary:
      'First-place finish in the Adversary Capture The Flag competition at the c0c0n international cybersecurity conference.',
  },
  {
    id: 'icpc-2023',
    index: '03',
    year: '2023',
    domain: 'COMPETITIVE CODING',
    title: 'ICPC Asia-West Regional Finalists',
    unit: 'Team ACM Amritapuri',
    summary:
      'Represented Amritapuri at the International Collegiate Programming Contest Asia-West regional finals.',
  },
  {
    id: 'sih-2022',
    index: '04',
    year: '2022',
    domain: 'NATIONAL HACKATHON',
    title: 'Two Teams Awarded at Smart India Hackathon',
    unit: 'Student Projects',
    summary:
      'Two chapter student engineering teams recognized at the nationwide Smart India Hackathon finale.',
  },
  {
    id: 'dome-ctf-2022',
    index: '05',
    year: '2022',
    domain: 'CYBERSECURITY',
    title: 'Runner-up at Dome CTF',
    unit: 'SIG Cyber',
    summary:
      'Second-place finish in competitive cybersecurity challenges across web exploitation and forensics.',
  },
  {
    id: 'hack-the-plan-2022',
    index: '06',
    year: '2022',
    domain: 'ARTIFICIAL INTELLIGENCE',
    title: 'Hack the Plan Winners',
    unit: 'SIG AI',
    summary:
      'Top prize for applied machine learning solution design built by SIG AI members.',
  },
];

export const CORE_MEMBERS: TeamMember[] = [
  { index: '01', name: 'Anaswara A', role: 'Chair', unit: 'Core Committee', category: 'Core', bioPlaceholder: 'Leads chapter operations, faculty coordination, and strategic initiatives.' },
  { index: '02', name: 'Sanjay', role: 'Vice Chair', unit: 'SIG AI', category: 'Core', bioPlaceholder: 'Oversees chapter programs and technical mentorship in SIG AI.' },
  { index: '03', name: 'Nishanth', role: 'Vice Chair', unit: 'SIG AI', category: 'Core', bioPlaceholder: 'Co-directs chapter execution and applied AI initiatives.' },
  { index: '04', name: 'Sreelaya', role: 'Secretary', unit: 'Core Committee', category: 'Core', bioPlaceholder: 'Manages chapter documentation, official records, and communications.' },
  { index: '05', name: 'Punit', role: 'Treasurer & SIG AI Lead', unit: 'SIG AI', category: 'Core', bioPlaceholder: 'Stewards chapter finances and directs SIG AI cohorts.' },
  { index: '06', name: 'Sai Anand', role: 'Web Master', unit: 'SIG Web & App', category: 'Core', bioPlaceholder: 'Maintains chapter digital infrastructure and web platforms.' },
  { index: '07', name: 'Semin', role: 'Cyber SIG Lead', unit: 'SIG Cyber', category: 'Core', bioPlaceholder: 'Leads cybersecurity labs, workshops, and CTF squads.' },
  { index: '08', name: 'Mounish', role: 'SIG Glitch Lead', unit: 'SIG Glitch', category: 'Core', bioPlaceholder: 'Directs game development jams and interactive engineering.' },
  { index: '09', name: 'Sreejith', role: 'Web & App Development Lead', unit: 'SIG Web & App', category: 'Core', bioPlaceholder: 'Coordinates web and mobile product builds across the chapter.' },
  { index: '10', name: 'Mohith', role: 'AI Co-Lead', unit: 'SIG AI', category: 'Core', bioPlaceholder: 'Co-leads ML study groups, tasks, and applied research.' },
  { index: '11', name: 'Poonguzhaly', role: 'Cyber Co-Lead', unit: 'SIG Cyber', category: 'Core', bioPlaceholder: 'Co-leads defensive/offensive workshops and CTF training.' },
  { index: '12', name: 'Meera', role: 'Web & App Co-Lead', unit: 'SIG Web & App', category: 'Core', bioPlaceholder: 'Co-leads frontend and product engineering tracks.' },
  { index: '13', name: 'Anirudh', role: 'Web & App Core Member', unit: 'SIG Web & App', category: 'Core', bioPlaceholder: 'Core engineering contributor for chapter web initiatives.' },
  { index: '14', name: 'Rajmohith', role: 'Cyber Core Member', unit: 'SIG Cyber', category: 'Core', bioPlaceholder: 'Core contributor to SIG Cyber labs and CTF challenges.' },
  { index: '15', name: 'Tenisha', role: 'Cyber Core Member', unit: 'SIG Cyber', category: 'Core', bioPlaceholder: 'Core contributor to SIG Cyber security sessions.' },
];

export const FACULTY_MEMBERS: TeamMember[] = [
  { index: '01', name: 'Dr. Geetha M', role: 'Faculty Sponsor', unit: 'Chapter Sponsor', category: 'Faculty', bioPlaceholder: 'Faculty Sponsor guiding chapter governance and academic alignment.' },
  { index: '02', name: 'Dr. Swaminathan J', role: 'Executive Committee Member', unit: 'Faculty Committee', category: 'Faculty', bioPlaceholder: 'Faculty advisor supporting chapter curriculum and technical reviews.' },
  { index: '03', name: 'Mr. P. K. Binu', role: 'Executive Committee Member', unit: 'Faculty Committee', category: 'Faculty', bioPlaceholder: 'Faculty mentor advising student initiatives and events.' },
  { index: '04', name: 'Dr. Gopakumar G', role: 'Executive Committee Member', unit: 'Faculty Committee', category: 'Faculty', bioPlaceholder: 'Faculty committee member guiding research and outreach.' },
  { index: '05', name: 'Dr. Lekshmi S. Nair', role: 'Executive Committee Member', unit: 'Faculty Committee', category: 'Faculty', bioPlaceholder: 'Faculty committee member advising student engineering programs.' },
  { index: '06', name: 'Shalu Murali', role: 'Executive Committee Member', unit: 'Faculty Committee', category: 'Faculty', bioPlaceholder: 'Faculty committee member supporting chapter operations.' },
  { index: '07', name: 'Priya M', role: 'Executive Committee Member', unit: 'Faculty Committee', category: 'Faculty', bioPlaceholder: 'Faculty committee member advising student technical activities.' },
];

export const ALUMNI_COHORTS = [
  { cohort: '2025-26', count: '10' },
  { cohort: '2024-25', count: '07' },
  { cohort: '2023-24', count: '10' },
  { cohort: '2022-23', count: '05' },
];

export const ALUMNI_MEMBERS: TeamMember[] = [
  { index: '01', name: 'Vasu', role: 'Chair / Cyber Lead', unit: 'Cohort 2025-26', category: 'Alumni', cohort: '2025-26', bioPlaceholder: 'Destination / current role placeholder pending alumni directory update.' },
  { index: '02', name: 'Johan Rajesh', role: 'Vice Chair / App & Web Head', unit: 'Cohort 2025-26', category: 'Alumni', cohort: '2025-26', bioPlaceholder: 'Destination / current role placeholder pending alumni directory update.' },
  { index: '03', name: 'Abinav Manoj', role: 'Vice Chair', unit: 'Cohort 2025-26', category: 'Alumni', cohort: '2025-26', bioPlaceholder: 'Destination / current role placeholder pending alumni directory update.' },
  { index: '04', name: 'Ananthakrishnan S', role: 'Webmaster / Treasurer', unit: 'Cohort 2025-26', category: 'Alumni', cohort: '2025-26', bioPlaceholder: 'Destination / current role placeholder pending alumni directory update.' },
  { index: '05', name: 'Keerthana', role: 'Secretary', unit: 'Cohort 2025-26', category: 'Alumni', cohort: '2025-26', bioPlaceholder: 'Destination / current role placeholder pending alumni directory update.' },
  { index: '06', name: 'Advyth', role: 'AI Lead', unit: 'Cohort 2025-26', category: 'Alumni', cohort: '2025-26', bioPlaceholder: 'Destination / current role placeholder pending alumni directory update.' },
  { index: '07', name: 'Vaishnav', role: 'App Development Lead', unit: 'Cohort 2025-26', category: 'Alumni', cohort: '2025-26', bioPlaceholder: 'Destination / current role placeholder pending alumni directory update.' },
  { index: '08', name: 'Ghanasyam', role: 'Web Development Lead', unit: 'Cohort 2025-26', category: 'Alumni', cohort: '2025-26', bioPlaceholder: 'Destination / current role placeholder pending alumni directory update.' },
  { index: '09', name: 'Abhinav G Nair', role: 'Glitch Lead', unit: 'Cohort 2025-26', category: 'Alumni', cohort: '2025-26', bioPlaceholder: 'Destination / current role placeholder pending alumni directory update.' },
  { index: '10', name: 'Aditi S', role: 'Media Lead', unit: 'Cohort 2025-26', category: 'Alumni', cohort: '2025-26', bioPlaceholder: 'Destination / current role placeholder pending alumni directory update.' },
];
