import profilePhoto from '../assets/profile.jpg';

export const PROFILE = {
  name: 'Puspalata Panigrahi',
  shortName: 'Puspalata',
  initials: 'PP',
  role: 'Full-Stack & AI Developer',
  heroRole: 'Software Dev · AI Systems',
  phone: '+91 6371029997',
  email: 'puspalatapanigrahi010@gmail.com',
  location: 'Bhubaneswar, Odisha',
  country: 'India',
  linkedin: 'https://www.linkedin.com/in/puspalata-panigrahi',
  github: 'https://github.com/Puspalata01',
  portfolioNote: 'Full-stack engineering with an eye for craft, motion, and privacy-first AI.',
  summary:
    'Computer Science undergraduate and freelance developer focused on full-stack and backend development. Experienced in building web applications, REST APIs, and AI-powered solutions, including a client e-commerce platform and a privacy-preserving browser agent.',
  // Drop your portrait into /public/me.jpg and update this path if you'd like it permanent
  photoUrl: profilePhoto,
  education: {
    degree: 'B.Tech in Computer Science Engineering',
    school: 'Driems University, Odisha',
    period: '2024–2028',
    cgpa: '8.9/10',
    coursework: [
      'Data Structures & Algorithms',
      'DBMS',
      'Object-Oriented Programming',
      'Probability & Statistics',
      'Discrete Mathematics',
    ],
  },
};

export const PIXEL_CHAPTERS = [
  {
    id: '01',
    title: 'Architecting Full-Stack Systems',
    iconType: 'ghost',
    accent: '#ff5200',
    description:
      'From clean REST APIs in Node.js and Express to relational MySQL schemas and MongoDB document stores, I design resilient architectures built to scale calmly under real traffic.',
    tag: 'BACKEND_&_APIS',
  },
  {
    id: '02',
    title: 'Shipping Client-Ready Products',
    iconType: 'cherries',
    accent: '#e11d48',
    description:
      'I bridge engineering and business outcomes — delivering live freelance websites, 3D commerce storefronts, and tailored digital experiences with measurable polish.',
    tag: 'PRODUCT_CRAFT',
  },
  {
    id: '03',
    title: 'Privacy-First AI Engineering',
    iconType: 'potion',
    accent: '#ea580c',
    description:
      'Combining on-device perception (WebGPU, WebAssembly, CLIP, OCR, NER) with LLMs and RAG pipelines so intelligent automation never leaks sensitive user context.',
    tag: 'AI_&_SECURITY',
  },
  {
    id: '04',
    title: 'Motion & Tactile Craft',
    iconType: 'heart',
    accent: '#ef4444',
    description:
      'I sweat the micro-interactions — GSAP timelines, Lenis inertia, tactile cards, and responsive interfaces that feel physically grounded and genuinely fun to explore.',
    tag: 'UI_CHOREOGRAPHY',
  },
  {
    id: '05',
    title: 'Driving Impact Through Code',
    iconType: 'bot',
    accent: '#10b981',
    description:
      'Whether winning 24-hour national hackathons or leading DRIEMS Coder’s Guild initiatives, I treat code as a natural extension of creativity, speed, and ownership.',
    tag: 'HACKATHONS_&_LEAD',
  },
];

export const PROJECTS = [
  {
    id: 'auraa-designs',
    folderNo: 'DIR_01',
    tabLabel: 'CLIENT PROJECT',
    title: 'AURAA Designs',
    subtitle: '3D E-commerce Platform',
    period: 'Live Client Build',
    folderColor: '#ffe4ef',
    tabColor: '#f472b6',
    sheetAccent: '#ec4899',
    stickyText: '360° lookbooks + virtual try-on!',
    stickyColor: '#fff37a',
    liveUrl: 'https://auraadesigns.com',
    githubUrl: null,
    badge: 'PRODUCTION',
    metrics: [
      { label: 'View Mode', value: '360° 3D' },
      { label: 'Assistant', value: 'RAG AI' },
      { label: 'Fit Engine', value: 'Made-to-Measure' },
    ],
    summary:
      'Interactive 3D e-commerce platform for a fashion brand featuring 360-degree look viewing, photo-based body measurement capture, and a RAG-powered AI Fashion Assistant.',
    bullets: [
      'Built an interactive 3D e-commerce platform for a fashion brand with 360-degree look viewing and shoppable outfits.',
      'Developed photo-based body measurement capture and 3D body modelling for virtual try-on and made-to-measure tailoring.',
      'Developed a RAG-based AI Fashion Assistant that uses website knowledge to answer product and brand questions and give fashion recommendations and styling guidance.',
    ],
    stack: ['React.js', 'Next.js', '3D Web Viewing', 'RAG Pipeline', 'Node.js', 'Tailwind CSS'],
    architecture: [
      'Storefront Layer → Interactive 360° outfit scenes & shoppable hotspots',
      'Fit Intelligence → Photo-based body measurement capture → 3D body model',
      'AI Stylist → Retrieval-Augmented Generation grounded in brand catalog & FAQs',
    ],
  },
  {
    id: 'aavaran-ai',
    folderNo: 'DIR_02',
    tabLabel: 'SIH 1ST PRIZE',
    title: 'Aavaran AI',
    subtitle: 'Privacy-Preserving Vision Browser Agent',
    period: 'Sept 2026 · SIH Selection Winner',
    folderColor: '#e8f4ff',
    tabColor: '#38bdf8',
    sheetAccent: '#2543f5',
    stickyText: '1st Prize @ College SIH Selection 🏆',
    stickyColor: '#d9f99d',
    liveUrl: null,
    githubUrl: 'https://github.com/Puspalata01',
    badge: 'WINNER · AI',
    metrics: [
      { label: 'Processing', value: 'On-Device' },
      { label: 'Runtime', value: 'WebGPU / WASM' },
      { label: 'LLMs', value: '3 Engines' },
    ],
    summary:
      'AI browser agent with on-device visual perception that detects, redacts, and tokenizes sensitive information before sharing screen context with Vision-Language Models.',
    bullets: [
      'Developed an AI browser agent with on-device visual perception to detect, redact, and tokenize sensitive information before sharing screen context with Vision-Language Models.',
      'Engineered a multi-layer PII redaction pipeline using CLIP, Tesseract OCR, BERT-NER, and MediaPipe, with WebGPU and WebAssembly for client-side processing.',
      'Integrated Google Gemini, Mistral Pixtral, and offline Ollama for privacy-aware browser automation.',
      'Built a security dashboard for session monitoring, performance analytics, and redaction auditing using Next.js and MongoDB.',
    ],
    stack: ['Next.js', 'MongoDB', 'WebGPU', 'WebAssembly', 'CLIP', 'Tesseract OCR', 'BERT-NER', 'MediaPipe', 'Gemini', 'Ollama'],
    architecture: [
      'Perception Layer → Client-side capture with WebGPU & WASM acceleration',
      'Multi-Layer Redaction → CLIP + OCR + BERT-NER + MediaPipe PII tokenization',
      'Reasoning & Audit → Gemini / Pixtral / Ollama + Next.js MongoDB security dashboard',
    ],
  },
  {
    id: 'blackmirror-ai',
    folderNo: 'DIR_03',
    tabLabel: 'DEEPFAKE AI',
    title: 'BlackMirror AI',
    subtitle: 'Deepfake Detection Platform',
    period: 'Live & Open Source',
    folderColor: '#fef3c7',
    tabColor: '#fbbf24',
    sheetAccent: '#d97706',
    stickyText: '98.1% accuracy · <2s response!',
    stickyColor: '#fbcfe8',
    liveUrl: 'https://github.com/Puspalata01',
    githubUrl: 'https://github.com/Puspalata01',
    badge: '98.1% ACC',
    metrics: [
      { label: 'Accuracy', value: '98.1%' },
      { label: 'Samples', value: '5000+' },
      { label: 'Latency', value: '< 2 sec' },
    ],
    summary:
      'Microservices-based deepfake detection platform pairing a Node.js/Express API gateway with Python ML inference models for fast, accurate media authenticity checks.',
    bullets: [
      'Designed a microservices-based architecture using Node.js and Express.',
      'Integrated Python machine learning models for deepfake detection.',
      'Achieved 98.1% accuracy on 5000+ samples with sub-2-second response time.',
    ],
    stack: ['Node.js', 'Express.js', 'Python ML', 'Microservices', 'REST APIs', 'React.js'],
    architecture: [
      'Gateway Service → Node.js & Express upload validation and request routing',
      'Inference Service → Python ML deepfake classifier pipeline',
      'Response Layer → Confidence scoring returned in under 2 seconds',
    ],
  },
];

export const EXPERIENCE = [
  {
    id: 'freelance',
    role: 'Freelance Web Developer',
    company: 'Self-employed',
    period: 'Present',
    type: 'ACTIVE',
    noteColor: '#fff37a',
    tapeColor: 'rgba(244, 114, 182, 0.72)',
    rotate: '-1.5deg',
    bullets: [
      'Building business, portfolio, and client websites for multiple startups and individuals.',
      'Handling end-to-end delivery from UI concepting and motion choreography to live deployment.',
    ],
    tags: ['React.js', 'Next.js', 'Tailwind CSS', 'GSAP', 'Lenis', 'Vercel'],
    hasCertificate: false,
  },
  {
    id: 'webzin',
    role: 'Web Development Intern',
    company: 'Webzin Infotech Pvt. Ltd.',
    period: '7 May 2026 – 7 Nov 2026',
    type: 'INTERNSHIP',
    noteColor: '#e0f2fe',
    tapeColor: 'rgba(200, 240, 74, 0.85)',
    rotate: '1.2deg',
    bullets: [
      'Developed a Hotel Management System website using PHP and SQL, with frontend design, animations, and interactive elements (HTML, CSS, JavaScript, Swiper.js, GSAP, Motion.js).',
      'Worked on WordPress development from late July to 6 November 2026.',
      'Completed tasks and assignments provided by mentors.',
    ],
    tags: ['PHP', 'SQL', 'HTML/CSS/JS', 'Swiper.js', 'GSAP', 'Motion.js', 'WordPress'],
    hasCertificate: true,
    certificateNote: 'Verified Internship Certificate — Webzin Infotech Pvt. Ltd.',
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
    title: '02 / Frontend & Motion',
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
    title: '03 / Backend & Databases',
    color: '#dcfce7',
    rotate: '-1.2deg',
    items: ['Node.js', 'Express.js', 'REST APIs', 'MySQL', 'MongoDB'],
  },
  {
    id: 'tools',
    title: '04 / Tools & Platforms',
    color: '#e0e7ff',
    rotate: '2.2deg',
    items: ['Git', 'GitHub', 'Postman', 'Vercel', 'WordPress'],
  },
  {
    id: 'core',
    title: '05 / Core CS Concepts',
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
    title: 'College-Level SIH Selection Hackathon',
    subtitle: 'Project: Aavaran AI',
    date: 'Sept 2026',
    color: '#fbcfe8',
    description:
      'Ranked 1st at the university Smart India Hackathon selection round with our privacy-preserving on-device Vision Browser Agent.',
  },
  {
    id: 'hackfest',
    award: '1st Place',
    title: 'HackFest 2.0 (SURAVI 2026)',
    subtitle: 'GIET Ghangapatna · National Level',
    date: 'Feb 2026',
    color: '#fff37a',
    description:
      'Won a 24-hour national-level hackathon by developing and presenting a complete AI-powered solution from scratch.',
  },
];

export const LEADERSHIP = {
  role: 'Project Lead',
  org: "DRIEMS Coder's Guild",
  subtitle: 'University Coding Club',
  detail: 'Conducted a university-level hackathon for Smart India Hackathon (SIH), mentoring teams and coordinating problem evaluations.',
};

export const CERTIFICATIONS = [
  {
    id: 'aws',
    title: 'AWS Solutions Architecture Job Simulation',
    issuer: 'Forage',
    tag: 'CLOUD & ARCH',
    serial: 'CERT-AWS-2026',
    accent: '#2543f5',
    bg: '#eef2ff',
    summary:
      'Completed practical architecture simulation designing scalable, cost-aware hosting infrastructure aligned with AWS best practices.',
    link: null,
  },
  {
    id: 'udemy',
    title: 'Full Stack Web Development',
    issuer: 'Udemy',
    tag: 'FULL STACK',
    serial: 'CERT-FSWD-2026',
    accent: '#ec4899',
    bg: '#fdf2f8',
    summary:
      'End-to-end training covering modern HTML/CSS/JS, React, Node.js, Express APIs, relational/NoSQL databases, and deployment.',
    link: null,
  },
  {
    id: 'webzin-cert',
    title: 'Web Development Internship Certificate',
    issuer: 'Webzin Infotech Pvt. Ltd.',
    tag: 'EXPERIENCE',
    serial: 'CERT-INT-2026',
    accent: '#65a30d',
    bg: '#f7fee7',
    summary:
      '6-month internship certificate (7 May 2026 – 7 Nov 2026) recognizing PHP/SQL Hotel Management development, GSAP motion work, and WordPress delivery.',
    link: null,
  },
];

export const GIT_LOG_LINES = [
  { hash: 'a9f3c2d', msg: 'feat: launch 360° try-on on AURAA' },
  { hash: '7e21b84', msg: 'feat: on-device PII redaction (Aavaran)' },
  { hash: '5c09d11', msg: 'perf: 98.1% deepfake acc <2s latency' },
  { hash: '2b84e6f', msg: 'trophy: 1st place HackFest 2.0 national' },
  { hash: '1d9a4c0', msg: 'style: add tactile folders & pink ribbon' },
];
