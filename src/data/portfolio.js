import profilePhoto from '../assets/profile.jpg';

export const PROFILE = {
  name: 'Puspalata Panigrahi',
  shortName: 'Puspalata',
  initials: 'PP',
  role: 'Web & AI Developer',
  heroRole: 'Web Developer · AI Builder',
  phone: '+91 6371029997',
  email: 'puspalatapanigrahi010@gmail.com',
  location: 'Bhubaneswar, Odisha',
  country: 'India',
  linkedin: 'https://www.linkedin.com/in/puspalata-panigrahi',
  github: 'https://github.com/Puspalata01',
  portfolioNote: 'Building clean websites, reliable back ends, and smart AI tools that respect your privacy.',
  summary:
    'Computer Science student and freelance developer who builds websites, apps, and practical AI tools — from online stores to privacy-safe browser helpers.',
  // Update src/assets/profile.jpg to change the portrait across the site
  photoUrl: profilePhoto,
  education: {
    degree: 'B.Tech in Computer Science Engineering',
    school: 'Driems University, Odisha',
    period: '2024–2028',
    cgpa: '8.9/10',
    coursework: [
      'Data Structures & Algorithms',
      'Databases (DBMS)',
      'Object-Oriented Programming',
      'Probability & Statistics',
      'Discrete Math',
    ],
  },
};

export const PIXEL_CHAPTERS = [
  {
    id: '01',
    title: 'Building Strong Foundations',
    iconType: 'ghost',
    accent: '#ff5200',
    description:
      'I build the behind-the-scenes systems that keep websites fast, secure, and reliable — from databases to the servers that power every click.',
    tag: 'BACK END & DATA',
  },
  {
    id: '02',
    title: 'Real Sites for Real People',
    iconType: 'cherries',
    accent: '#e11d48',
    description:
      'I turn ideas into live websites people actually use — including online stores, portfolios, and custom 3D shopping experiences.',
    tag: 'CLIENT WORK',
  },
  {
    id: '03',
    title: 'AI That Protects Privacy',
    iconType: 'potion',
    accent: '#ea580c',
    description:
      'I build smart AI tools that run right on your device, hiding private details before any information ever gets shared online.',
    tag: 'AI & PRIVACY',
  },
  {
    id: '04',
    title: 'Smooth, Thoughtful Design',
    iconType: 'heart',
    accent: '#ef4444',
    description:
      'I care about the small details — gentle animations, clean layouts, and pages that feel natural and enjoyable on any screen.',
    tag: 'DESIGN & MOTION',
  },
  {
    id: '05',
    title: 'Learning by Building',
    iconType: 'bot',
    accent: '#10b981',
    description:
      'From winning 24-hour coding contests to helping lead my college coding club, I love solving real problems with a team.',
    tag: 'TEAMWORK & WINS',
  },
];

export const PROJECTS = [
  {
    id: 'auraa-designs',
    folderNo: 'DIR_01',
    tabLabel: 'CLIENT WORK',
    title: 'AURAA Designs',
    subtitle: '3D Online Fashion Store',
    period: 'Live Client Project',
    folderColor: '#ffe4ef',
    tabColor: '#f472b6',
    sheetAccent: '#ec4899',
    stickyText: '360° views + virtual try-on!',
    stickyColor: '#fff37a',
    liveUrl: 'https://auraadesigns.com',
    githubUrl: null,
    badge: 'LIVE SITE',
    metrics: [
      { label: 'View', value: '360° 3D' },
      { label: 'Helper', value: 'AI Stylist' },
      { label: 'Sizing', value: 'Custom Fit' },
    ],
    summary:
      'An interactive fashion website where shoppers can spin outfits in 360 degrees, get custom fit measurements from a photo, and chat with an AI stylist.',
    bullets: [
      'Created an interactive 3D store where shoppers can rotate outfits 360 degrees and buy straight from the look.',
      'Added photo-based body measurements and a 3D model so customers can preview fits and order custom-tailored clothes.',
      'Built an AI Fashion Assistant that answers product questions and suggests outfits using the brand’s own catalog.',
    ],
    stack: ['React.js', 'Next.js', '3D Web Viewing', 'RAG Pipeline', 'Node.js', 'Tailwind CSS'],
    architecture: [
      'Online Store → 360° outfit views you can rotate and shop right away',
      'Custom Fit → Takes measurements from a photo to build a 3D fit model',
      'AI Stylist → Answers questions and gives outfit tips from the brand’s catalog',
    ],
  },
  {
    id: 'aavaran-ai',
    folderNo: 'DIR_02',
    tabLabel: '1ST PRIZE · SIH',
    title: 'Aavaran AI',
    subtitle: 'Privacy-Safe AI Browser Helper',
    period: 'Sept 2026 · SIH Selection Winner',
    folderColor: '#e8f4ff',
    tabColor: '#38bdf8',
    sheetAccent: '#2543f5',
    stickyText: '1st Prize at College SIH Round 🏆',
    stickyColor: '#d9f99d',
    liveUrl: null,
    githubUrl: 'https://github.com/Puspalata01',
    badge: '1ST PRIZE',
    metrics: [
      { label: 'Privacy', value: 'On-Device' },
      { label: 'Speed', value: 'In-Browser' },
      { label: 'AI Options', value: '3 Models' },
    ],
    summary:
      'A smart browser helper that spots and hides private details on your screen right on your device, keeping personal info safe before AI sees it.',
    bullets: [
      'Built a browser helper that finds and hides private information on screen before anything is sent to an AI.',
      'Runs privacy checks directly on your device so sensitive text and images stay local.',
      'Works with multiple AI services (Gemini, Mistral Pixtral, and offline Ollama) depending on your needs.',
      'Added a simple dashboard to track sessions, speed, and what information was hidden.',
    ],
    stack: ['Next.js', 'MongoDB', 'WebGPU', 'WebAssembly', 'CLIP', 'Tesseract OCR', 'BERT-NER', 'MediaPipe', 'Gemini', 'Ollama'],
    architecture: [
      'On-Device Scan → Checks your screen right in the browser, keeping data local',
      'Privacy Shield → Automatically hides names, personal text, and sensitive areas',
      'AI & Dashboard → Connects to your chosen AI and logs every hidden item cleanly',
    ],
  },
  {
    id: 'blackmirror-ai',
    folderNo: 'DIR_03',
    tabLabel: 'DEEPFAKE CHECK',
    title: 'BlackMirror AI',
    subtitle: 'Fake Media Detection Tool',
    period: 'Live & Open Source',
    folderColor: '#fef3c7',
    tabColor: '#fbbf24',
    sheetAccent: '#d97706',
    stickyText: '98.1% accurate · under 2 seconds!',
    stickyColor: '#fbcfe8',
    liveUrl: 'https://github.com/Puspalata01',
    githubUrl: 'https://github.com/Puspalata01',
    badge: '98.1% ACCURATE',
    metrics: [
      { label: 'Accuracy', value: '98.1%' },
      { label: 'Tested On', value: '5,000+ files' },
      { label: 'Speed', value: 'Under 2 sec' },
    ],
    summary:
      'A fast tool that checks photos and videos for AI-made fakes (deepfakes) and gives you a clear result in under two seconds.',
    bullets: [
      'Split the upload handler and the detection model so requests stay fast and easy to maintain.',
      'Connected machine learning models built to spot edited or AI-generated media.',
      'Reached 98.1% accuracy across 5,000+ test files with results in under 2 seconds.',
    ],
    stack: ['Node.js', 'Express.js', 'Python ML', 'Microservices', 'REST APIs', 'React.js'],
    architecture: [
      'Upload Step → Checks the file safely and sends it for review',
      'Fake Detection → Scans the media for signs of AI editing or deepfakes',
      'Clear Result → Sends back a confidence score in under 2 seconds',
    ],
  },
];

export const EXPERIENCE = [
  {
    id: 'freelance',
    role: 'Freelance Web Developer',
    company: 'Self-employed',
    period: 'Present',
    type: 'CURRENT',
    noteColor: '#fff37a',
    tapeColor: 'rgba(244, 114, 182, 0.72)',
    rotate: '-1.5deg',
    bullets: [
      'Building business sites, portfolios, and custom web apps for startups and individuals.',
      'Handling the full process — from layout ideas and animations to launching the live site.',
    ],
    tags: ['React.js', 'Next.js', 'Tailwind CSS', 'GSAP', 'Lenis', 'Vercel'],
    hasCertificate: false,
  },
  {
    id: 'webzin',
    role: 'Web Development Intern',
    company: 'Webzin Infotech Pvt. Ltd.',
    period: 'May 7, 2026 – Nov 7, 2026',
    type: 'INTERNSHIP',
    noteColor: '#e0f2fe',
    tapeColor: 'rgba(200, 240, 74, 0.85)',
    rotate: '1.2deg',
    bullets: [
      'Built a hotel management website with interactive pages, smooth animations, and a working database.',
      'Worked on WordPress sites from late July to early November 2026.',
      'Delivered weekly updates and mentor assignments on schedule.',
    ],
    tags: ['PHP', 'SQL', 'HTML/CSS/JS', 'Swiper.js', 'GSAP', 'Motion.js', 'WordPress'],
    hasCertificate: true,
    certificateNote: 'Internship Certificate — Webzin Infotech Pvt. Ltd.',
  },
];

export const SKILL_NOTES = [
  {
    id: 'languages',
    title: '01 / Languages',
    color: '#fff37a',
    rotate: '-2.5deg',
    items: ['Java', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: '02 / Design & Interface',
    color: '#fce7f3',
    rotate: '1.8deg',
    items: [
      'React.js',
      'Next.js',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'Tailwind CSS',
      'GSAP',
      'Framer Motion',
      'Lenis',
    ],
  },
  {
    id: 'backend',
    title: '03 / Servers & Data',
    color: '#dcfce7',
    rotate: '-1.2deg',
    items: ['Node.js', 'Express.js', 'REST APIs', 'MySQL', 'MongoDB'],
  },
  {
    id: 'tools',
    title: '04 / Tools I Use',
    color: '#e0e7ff',
    rotate: '2.2deg',
    items: ['Git', 'GitHub', 'Postman', 'Vercel', 'WordPress'],
  },
  {
    id: 'core',
    title: '05 / Computer Science Basics',
    color: '#ffedd5',
    rotate: '-1.6deg',
    items: [
      'Data Structures & Algorithms',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'sih',
    award: '1st Prize',
    title: 'Smart India Hackathon — College Round',
    subtitle: 'Project: Aavaran AI',
    date: 'Sept 2026',
    color: '#fbcfe8',
    description:
      'Won 1st place at the college selection round with our privacy-safe AI browser helper.',
  },
  {
    id: 'hackfest',
    award: '1st Place',
    title: 'HackFest 2.0 (SURAVI 2026)',
    subtitle: 'GIET Ghangapatna · National Event',
    date: 'Feb 2026',
    color: '#fff37a',
    description:
      'Won 1st place in a 24-hour national coding contest by building and pitching a working AI tool from scratch.',
  },
];

export const LEADERSHIP = {
  role: 'Project Lead',
  org: "DRIEMS Coder's Guild",
  subtitle: 'University Coding Club',
  detail: 'Ran a college-level hackathon for the Smart India Hackathon (SIH), guiding student teams and helping judge project ideas.',
};

export const CERTIFICATIONS = [
  {
    id: 'aws',
    title: 'AWS Solutions Architecture Job Simulation',
    issuer: 'Forage',
    tag: 'CLOUD',
    serial: 'CERT-AWS-2026',
    accent: '#2543f5',
    bg: '#eef2ff',
    summary:
      'Practiced designing reliable, budget-friendly cloud setups following AWS best practices.',
    link: null,
  },
  {
    id: 'udemy',
    title: 'Full Stack Web Development',
    issuer: 'Udemy',
    tag: 'WEB DEV',
    serial: 'CERT-FSWD-2026',
    accent: '#ec4899',
    bg: '#fdf2f8',
    summary:
      'Covered the full process of building websites — pages, servers, databases, and launching online.',
    link: null,
  },
  {
    id: 'webzin-cert',
    title: 'Web Development Internship Certificate',
    issuer: 'Webzin Infotech Pvt. Ltd.',
    tag: 'INTERNSHIP',
    serial: 'CERT-INT-2026',
    accent: '#65a30d',
    bg: '#f7fee7',
    summary:
      '6-month internship certificate (May 7 – Nov 7, 2026) for building a hotel management site, interactive animations, and WordPress pages.',
    link: null,
  },
];

export const GIT_LOG_LINES = [
  { hash: 'a9f3c2d', msg: 'Added 360° try-on to AURAA' },
  { hash: '7e21b84', msg: 'Built privacy shield in Aavaran' },
  { hash: '5c09d11', msg: 'Hit 98.1% accuracy under 2 sec' },
  { hash: '2b84e6f', msg: 'Won 1st place at HackFest 2.0' },
  { hash: '1d9a4c0', msg: 'Polished folders & pink ribbon' },
];
