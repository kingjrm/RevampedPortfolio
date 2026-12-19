export interface Project {
  title: string;
  subtitle?: string;
  description: string;
  tags: string[];
  url: string;
  liveUrl?: string;
  githubUrl?: string;
  image: string;
  category: 'web' | 'mobile' | 'design';
  year?: string;
  features: string[];
  guideSteps: { title: string; desc: string }[];
  repoStats?: {
    stars: number;
    forks: number;
    watchers: number;
    languages: { name: string; percent: number }[];
  };
}

export interface Experience {
  id: string;
  title: string;
  organization: string;
  date: string;
  location?: string;
  description: string;
  highlights?: string[];
  tags?: string[];
  type: 'work' | 'leadership';
  iconName: string;
}

export interface HonorEvent {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  category: 'award' | 'event';
  iconName: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
  description: string;
  iconName: string;
}

export const personalInfo = {
  name: "King Jerome P. Lacerna",
  shortName: "King Jerome",
  initials: "KJ",
  title: "Product & Innovation Lead · Full Stack Developer",
  subTitle: "Full Stack Developer & UI/UX Designer",
  bio: "BSIT (Service Management) graduate from Batangas State University crafting clean, accessible web applications, design systems, and user-centered digital products.",
  location: "Padre Garcia, Batangas, PH",
  email: "lacernakingjeromep@gmail.com",
  linkedin: "https://www.linkedin.com/in/king-jerome-lacerna-6a586334a",
  github: "https://github.com/kingjrm",
  resumeUrl: "/Resume - King Jerome P. Lacerna.pdf",
  gwa: "1.4286",
  gwaDetails: "Dean's Lister (1st–4th Year) • Graduated July 2026",
  semesters: [
    { name: "1st Year • 1st Sem", gwa: "1.52", status: "Dean's Lister" },
    { name: "1st Year • 2nd Sem", gwa: "1.48", status: "Dean's Lister" },
    { name: "2nd Year • 1st Sem", gwa: "1.38", status: "President's List Equivalent" },
    { name: "2nd Year • 2nd Sem", gwa: "1.40", status: "Dean's Lister" },
    { name: "3rd Year • 1st Sem", gwa: "1.35", status: "President's List Equivalent" },
    { name: "3rd Year • 2nd Sem", gwa: "1.32", status: "President's List Equivalent" },
    { name: "4th Year • 1st Sem", gwa: "1.42", status: "Dean's Lister" }
  ]
};

export const projectsData: Project[] = [
  {
    title: "Plotoryx",
    subtitle: "Ad-Free Movies, TV & Anime Streaming",
    description:
      "A cinematic dark-mode streaming web platform for discovering and watching movies, TV shows, and anime with multi-server playback, watchlist tracking, and franchise collections.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Streaming UI"],
    url: "https://plotoryx.onrender.com",
    liveUrl: "https://plotoryx.onrender.com",
    image: "/assets/images/plotoryx.png",
    category: "web",
    year: "2026",
    features: [
      "Full-bleed auto-rotating hero showcase with ratings, genre tags, and quick actions",
      "Horizontal carousels for Trending, Top 10, New in Theaters, Franchises, and Coming Soon",
      "Floating glassmorphic navigation with keyboard-accessible search (S shortcut) & Watchlist",
      "Surprise Me random discovery action and multi-server media playback experience"
    ],
    guideSteps: [
      { title: "Browse & Discover", desc: "Explore curated Top 10, Trending Today, Coming Soon, and major Franchise collections." },
      { title: "Instant Search", desc: "Press 'S' or use the top pill search bar to jump straight to movies, shows, or anime." },
      { title: "Inspect & Queue", desc: "Open title details for synopsis, cast/metadata, trailers, or save to Watchlist." },
      { title: "Ad-Free Playback", desc: "Launch playback cleanly with selectable streaming servers and distraction-free UI." }
    ]
  },
  {
    title: "Giftly",
    subtitle: "Zero-Signup Secret Santa Organizer",
    description:
      "A cheerful, privacy-first Secret Santa and holiday gift exchange web app where hosts create events, draw fair secret matches, and share a single link or event code.",
    tags: ["Next.js", "React", "Tailwind CSS", "Web App"],
    url: "https://giftly-8sac.onrender.com",
    liveUrl: "https://giftly-8sac.onrender.com",
    image: "/assets/images/giftly.png",
    category: "web",
    year: "2026",
    features: [
      "Zero-signup workflow focused on speed and participant privacy",
      "Dual-tab Start Exchange and Join / Open Link card interface",
      "Dynamic participant roster builder with instant event code generation",
      "Fair secret match drawing with shareable link and wishlist viewing"
    ],
    guideSteps: [
      { title: "Create Exchange", desc: "Name the gift exchange, add an optional party date, and list participants." },
      { title: "Draw Secret Matches", desc: "Generate randomized, fair Secret Santa pairings with one click." },
      { title: "Share Single Link", desc: "Send the unique event code or invite link to everyone in the group." },
      { title: "Claim & View Match", desc: "Participants open the link, claim their name, and view their match & wishlist." }
    ]
  },
  {
    title: "Attendly",
    subtitle: "QR Student Attendance System",
    description:
      "A live QR Student Attendance System for instant classroom check-ins synced with class time windows, featuring camera-based QR scanning, manual student ID fallback, student QR pass registration, and an admin console.",
    tags: ["Next.js", "TypeScript", "QR Scanner", "Web App"],
    url: "https://attendly-web.onrender.com",
    liveUrl: "https://attendly-web.onrender.com",
    image: "/assets/images/attendly.png",
    category: "web",
    year: "2026",
    features: [
      "Camera-based QR Code Scanner with live status indicator and instant verification",
      "Manual Student ID entry with optional subject selection for Grade 10–12 classes",
      "Dedicated Student Portal, QR Pass Registration, and Admin Console routes",
      "Real-time session check-in log paired with a live date and time clock"
    ],
    guideSteps: [
      { title: "Scan QR or Enter ID", desc: "Start the camera scanner to read a student QR pass or enter a Student ID manually." },
      { title: "Select Subject Window", desc: "Choose General Attendance or a specific class subject synced with time windows." },
      { title: "Verify & Log Check-In", desc: "Record attendance instantly and view entries in Recent Check-Ins." },
      { title: "Student & Admin Portals", desc: "Register for a QR pass or manage classes and records in the Admin Console." }
    ]
  },
  {
    title: "School Skill",
    subtitle: "Modern Learning Management System (LMS)",
    description:
      "A modern Next.js, React 19, Prisma & PostgreSQL Learning Management System (SchoolSKILLS) bringing courses, assignments, quizzes, grades, and campus announcements together across dedicated Student, Teacher, and Administrator portals.",
    tags: ["Next.js", "React 19", "Prisma", "PostgreSQL"],
    url: "https://school-lms-jdk1.onrender.com",
    liveUrl: "https://school-lms-jdk1.onrender.com",
    githubUrl: "https://github.com/kingjrm/School-Skill",
    image: "/assets/images/school-skill.png",
    category: "web",
    year: "2026",
    features: [
      "Three role-based portals for students, educators, and administrators",
      "6-character join-code course enrollment with academic term scheduling",
      "Course Hub, Assignment Management, Quiz Engine, and Smart Grading",
      "Live performance analytics, task planner, and priority campus announcements"
    ],
    guideSteps: [
      { title: "Portal Onboarding", desc: "Register or sign in to Student, Educator, or Admin LMS portals." },
      { title: "Join With Code", desc: "Enroll in active courses using 6-character classroom join codes." },
      { title: "Assignments & Quizzes", desc: "Complete modules, upload coursework, and take quizzes online." },
      { title: "Grading & Analytics", desc: "Track live grades, academic schedules, and campus updates." }
    ],
    repoStats: {
      stars: 13,
      forks: 2,
      watchers: 3,
      languages: [
        { name: "TypeScript", percent: 70 },
        { name: "Prisma", percent: 18 },
        { name: "Tailwind", percent: 12 }
      ]
    }
  },
  {
    title: "Genshin Spin",
    subtitle: "Gacha Spin-Wheel & Boss Challenge Builder",
    description:
      "An interactive Genshin Impact spin-the-wheel randomizer and boss-challenge team builder across 124 characters, featuring multi-criteria roster filters, active pool stats, auto-removal toggles, and session battle records.",
    tags: ["Next.js", "React", "Tailwind CSS", "Web App"],
    url: "https://genshin-spin.onrender.com",
    liveUrl: "https://genshin-spin.onrender.com",
    image: "/assets/images/genshin-spin.png",
    category: "web",
    year: "2026",
    features: [
      "124-character spin wheel with 5★/4★ pool stats and custom background settings",
      "Deep roster filtering by rarity, element, gender, weapon, region, and team synergy",
      "Configurable 1–4 slot team builder with optional Remove After Spin mode",
      "Session Battle Record tracker logging boss challenges, teams, and clear times"
    ],
    guideSteps: [
      { title: "Filter & Manage Roster", desc: "Narrow the 124-character wheel by rarity, element, weapon, or region." },
      { title: "Configure Team Size", desc: "Pick a 1–4 slot party size and toggle auto-removal after each roll." },
      { title: "Spin the Wheel", desc: "Roll randomized teammates directly from the active pool." },
      { title: "Log Battle Records", desc: "Track boss challenge outcomes and clear times in Session Records." }
    ]
  },
  {
    title: "Genshin Archive",
    subtitle: "Teyvat Lore, World & Character Archive",
    description:
      "An editorial Genshin Impact lore and world archive ('Teyvat Archive') featuring bold typographic spreads, Archon & entity classified files, story chapters, nation indices, and interconnected lore entries.",
    tags: ["Next.js", "TypeScript", "Editorial UI", "Archive"],
    url: "https://genshin-lyart.onrender.com",
    liveUrl: "https://genshin-lyart.onrender.com",
    image: "/assets/images/genshin-archive.png",
    category: "web",
    year: "2026",
    features: [
      "Editorial hero showcase with bold typography and scrolling lore marquee",
      "Indexed navigation across Characters, Archon & Entity Files, and Story Chapters",
      "Dedicated World & Regions, Nation Index, and Lore Connections views",
      "High-contrast brutalist layout pairing character artwork with structured dossiers"
    ],
    guideSteps: [
      { title: "Enter the Archive", desc: "Explore the editorial landing spread and featured Teyvat chapters." },
      { title: "Open Navigation Index", desc: "Use the header Menu to jump between Characters, Files, Arcs, and Lore." },
      { title: "Browse Character & Entity Files", desc: "Inspect character profiles and classified Archon dossiers." },
      { title: "Trace Lore Connections", desc: "Follow regions, nations, and story chapters across Teyvat." }
    ]
  },
  {
    title: "Bookside",
    subtitle: "Nationwide New & Pre-Loved Book Marketplace",
    description:
      "Bookside Street — an e-commerce book marketplace developed with Tech Executive Labs for discovering, buying, and selling new and pre-loved books nationwide, complete with genre browsing, Book Rush deals, condition grading, and seller verification.",
    tags: ["TypeScript", "React", "Tailwind CSS", "E-Commerce"],
    url: "https://bookside.st",
    liveUrl: "https://bookside.st",
    githubUrl: "https://github.com/kingjrm/Bookside-Marketplace",
    image: "/assets/images/bookside-live.png",
    category: "web",
    year: "2025",
    features: [
      "Genre-indexed catalog across Fiction, Business, YA, History, and Self-Help",
      "Quick-filter discovery for Book Rush Deals, Under ₱200, and New Arrivals",
      "Condition-graded product listings (New, Like New, Good) with 5-star ratings",
      "Verified seller badges, cart checkout, and nationwide shipping support"
    ],
    guideSteps: [
      { title: "Discover & Filter", desc: "Search titles or filter by genre, condition, price tier, and Book Rush deals." },
      { title: "Inspect Listing", desc: "Check book condition grade, author metadata, ratings, and verified seller details." },
      { title: "Add to Cart", desc: "Queue new or pre-loved titles into your cart for checkout." },
      { title: "Nationwide Delivery", desc: "Complete your order and track shipping across the Philippines." }
    ],
    repoStats: {
      stars: 34,
      forks: 8,
      watchers: 12,
      languages: [
        { name: "TypeScript", percent: 68 },
        { name: "React", percent: 22 },
        { name: "Tailwind", percent: 10 }
      ]
    }
  },
  {
    title: "Responsys • MDRRMO",
    subtitle: "Disaster Incident & Dispatch Platform",
    description:
      "An incident management and disaster response capstone system for MDRRMO Padre Garcia enabling citizen emergency reporting and real-time dispatcher unit coordination.",
    tags: ["React", "Node.js", "MongoDB", "Figma"],
    url: "https://www.figma.com/design/lVszmaSnQdLW7cx2S8srut/MDRRMO-Capstone?node-id=0-1",
    liveUrl: "https://responsysgarcia.com",
    githubUrl: "https://github.com/kingjrm/Responsys-MDRRMO",
    image: "/assets/images/responsysFigma.jpg",
    category: "web",
    year: "2025",
    features: [
      "One-tap citizen emergency reporting with GPS coordinate pin drop",
      "Centralized dispatcher console overlaying live incident maps",
      "Drag-and-drop responder crew assignment and routing controls",
      "Real-time incident timelines and telemetry logs"
    ],
    guideSteps: [
      { title: "Crisis Report", desc: "Citizens file reports, attach photos, and drop geographic emergency pins." },
      { title: "Dispatcher Alert", desc: "The Padre Garcia command center plots incoming alerts on full-screen maps." },
      { title: "Unit Routing", desc: "Dispatchers verify details and assign nearby MDRRMO units." },
      { title: "Responder Portal", desc: "Field crews receive dispatch coordinates and log status updates." }
    ],
    repoStats: {
      stars: 28,
      forks: 7,
      watchers: 11,
      languages: [
        { name: "React", percent: 50 },
        { name: "Node.js", percent: 30 },
        { name: "MongoDB", percent: 20 }
      ]
    }
  },
  {
    title: "OJT Organizer",
    subtitle: "Internship Tracking & Approval System",
    description:
      "An On-the-Job Training tracking application for monitoring student internship hours, daily logs, supervisor sign-offs, and coordinator analytics.",
    tags: ["Figma", "Design System", "Product Management"],
    url: "https://www.figma.com/design/SdRPGA0j5V7RWUEyJmgBN7/OJT-Organizer?node-id=0-1",
    githubUrl: "https://github.com/kingjrm/OJT-Organizer",
    image: "/assets/images/ojtFigma.jpg",
    category: "design",
    year: "2025",
    features: [
      "Real-time student hour logging and supervisor approval workflows",
      "Coordinator analytics dashboard for BSU requirement tracking",
      "Structured timesheet generation with exportable reports",
      "Guided trainee onboarding and milestone monitoring"
    ],
    guideSteps: [
      { title: "Explore Blueprint", desc: "Inspect interactive dashboard layouts, user flows, and wireframes in Figma." },
      { title: "Trainee Hours Logging", desc: "Students log daily tasks and timestamps for supervisor verification." },
      { title: "Supervisor Approval", desc: "Supervisors review requests, sign off hours, and rate performance." },
      { title: "Analytics Dashboard", desc: "Coordinators track completion progress and verify documents." }
    ],
    repoStats: {
      stars: 14,
      forks: 3,
      watchers: 5,
      languages: [
        { name: "Figma Canvas", percent: 75 },
        { name: "Framer Proto", percent: 25 }
      ]
    }
  },
  {
    title: "LibraLink • BSU Lipa",
    subtitle: "University Library & Attendance Blueprint",
    description:
      "High-fidelity library management and student attendance monitoring platform designed for Batangas State University – Lipa Campus.",
    tags: ["Figma", "UI/UX", "Responsive", "Library System"],
    url: "https://www.figma.com/design/IVB1rvkB3edy6krUrvnA86/High-Fidelity-Wireframe-Libralink?node-id=0-1",
    githubUrl: "https://github.com/kingjrm/LibraLink-LMS",
    image: "/assets/images/libralinkFigma.jpg",
    category: "design",
    year: "2024",
    features: [
      "Automated borrowing ledger and overdue penalty trackers",
      "QR-code student check-in gateway for study area attendance",
      "Searchable BSU library catalog inventory",
      "Librarian console for rapid barcode checkouts"
    ],
    guideSteps: [
      { title: "Interactive Wireframe", desc: "Review responsive high-fidelity BSU library interfaces on Figma." },
      { title: "Access Logging", desc: "Students scan QR entry passes to log attendance inside library zones." },
      { title: "Book Searching", desc: "Look up available volumes, check status, and queue borrowing slips." },
      { title: "Librarian Check-in", desc: "Confirm slips via barcode scan and calculate return dates." }
    ],
    repoStats: {
      stars: 16,
      forks: 4,
      watchers: 6,
      languages: [
        { name: "UI Design", percent: 80 },
        { name: "UX Mapping", percent: 20 }
      ]
    }
  },
  {
    title: "Jawibi App",
    subtitle: "Dual-Interface Food Ordering Mobile App",
    description:
      "Mobile food ordering system with customer and admin interfaces built to help restaurants track sales and manage table queues efficiently.",
    tags: ["React Native", "Expo", "JavaScript", "Admin Dashboard"],
    url: "https://github.com/kingjrm/Jawibi-Ordering-System",
    githubUrl: "https://github.com/kingjrm/Jawibi-Ordering-System",
    image: "/assets/images/jawibi.jpg",
    category: "mobile",
    year: "2024",
    features: [
      "Customizable customer menu with live cart management",
      "Real-time table notification and order queue tracking",
      "Daily sales analytics inside the admin panel",
      "Thermal receipt printer integration support"
    ],
    guideSteps: [
      { title: "Application Launch", desc: "Run the ordering system on Android or iOS simulators via Expo Go." },
      { title: "Menu Selection", desc: "Browse categories, customize sides, and build an active table order." },
      { title: "Table Checkout", desc: "Confirm table code, select payment method, and send to kitchen." },
      { title: "Kitchen Display", desc: "Admins monitor incoming queues and update preparation status." }
    ],
    repoStats: {
      stars: 9,
      forks: 1,
      watchers: 4,
      languages: [
        { name: "JavaScript", percent: 82 },
        { name: "React Native", percent: 15 },
        { name: "HTML/CSS", percent: 3 }
      ]
    }
  },
  {
    title: "My Diary",
    subtitle: "Client-Side Encrypted Journal",
    description:
      "A private, client-side encrypted personal journaling web app for recording thoughts, tracking daily moods, and visualizing emotional trends.",
    tags: ["JavaScript", "HTML5", "CSS3", "Encryption"],
    url: "https://yellowgreen-shark-241679.hostingersite.com",
    liveUrl: "https://yellowgreen-shark-241679.hostingersite.com",
    githubUrl: "https://github.com/kingjrm/My-Thoughts",
    image: "/assets/images/diaryApp.jpg",
    category: "web",
    year: "2024",
    features: [
      "Client-side diary entry encryption for personal privacy",
      "Monthly mood tracking with visual correlation charts",
      "Rich text formatting with markdown-style editing",
      "Warm reading themes and encrypted local exports"
    ],
    guideSteps: [
      { title: "New Reflections", desc: "Start an entry and tag your daily mood for trend tracking." },
      { title: "Diary Formatting", desc: "Format entries with highlights, quotes, and structured lists." },
      { title: "Mood Analytics", desc: "Inspect monthly mood histograms and writing activity." },
      { title: "Encrypted Export", desc: "Download entries locally as encrypted backup files." }
    ],
    repoStats: {
      stars: 11,
      forks: 2,
      watchers: 4,
      languages: [
        { name: "JavaScript", percent: 75 },
        { name: "HTML", percent: 15 },
        { name: "CSS", percent: 10 }
      ]
    }
  },
  {
    title: "InventoryBox",
    subtitle: "Warehouse & SKU Asset Manager",
    description:
      "An administrative asset registry and warehouse manager to monitor SKU counts, storage bins, and automated restock purchase drafts.",
    tags: ["Python", "Flask", "Figma", "Inventory"],
    url: "https://www.figma.com/design/oFwmxHmlpeE0EDAyYVaEZ6/InventoryBox",
    githubUrl: "https://github.com/kingjrm/InventoryBox",
    image: "/assets/images/inventoryBox.jpg",
    category: "design",
    year: "2024",
    features: [
      "Live SKU tracker with instant low-stock alert indicators",
      "Supplier ledger integration and purchase order drafts",
      "Multi-location storage bin allocation tracking",
      "Batch QR code export utility for catalog items"
    ],
    guideSteps: [
      { title: "Asset Registry", desc: "Register SKU items, tags, and baseline inventory counts." },
      { title: "Barcode Scanning", desc: "Log stock movement quickly via connected barcode scanners." },
      { title: "Purchase Orders", desc: "Generate restock drafts and monitor incoming shipments." },
      { title: "Inventory Audit", desc: "Export PDF sheets and reconcile physical stock counts." }
    ],
    repoStats: {
      stars: 15,
      forks: 3,
      watchers: 6,
      languages: [
        { name: "Python", percent: 55 },
        { name: "Flask", percent: 25 },
        { name: "HTML/CSS", percent: 20 }
      ]
    }
  },
  {
    title: "Modern Weather App",
    subtitle: "Adaptive Android Meteorology Client",
    description:
      "Geographic weather mobile application powered by OpenWeatherMap APIs with 7-day forecast charts and adaptive time-of-day themes.",
    tags: ["Kotlin", "Android SDK", "REST API", "OpenWeather"],
    url: "https://www.figma.com/design/JmpNFi8whNb84iDYHvU1Nq/Weather-App",
    githubUrl: "https://github.com/kingjrm/Modern-Weather",
    image: "/assets/images/weatherApp.jpg",
    category: "mobile",
    year: "2024",
    features: [
      "Geographic forecasts powered by OpenWeatherMap REST APIs",
      "Adaptive gradient backgrounds synced to local time & conditions",
      "7-day temperature and humidity trend visualizations",
      "Multi-city pinned dashboard for quick switching"
    ],
    guideSteps: [
      { title: "API Setup", desc: "Configure OpenWeatherMap credentials in environment properties." },
      { title: "Location Sync", desc: "Grant location permissions to fetch hyper-local weather telemetry." },
      { title: "Detailed Metrics", desc: "Expand panels for UV index, wind speed, and air quality." },
      { title: "Pinned Cities", desc: "Swipe across bookmarked cities to compare conditions." }
    ],
    repoStats: {
      stars: 19,
      forks: 4,
      watchers: 7,
      languages: [
        { name: "Kotlin", percent: 82 },
        { name: "XML Layouts", percent: 15 },
        { name: "Gradle Script", percent: 3 }
      ]
    }
  }
];

export const experienceData: Experience[] = [
  {
    id: "exp-internship",
    title: "Product & Innovation Lead (Intern)",
    organization: "Tech Executive Labs I.T. Solutions",
    date: "Feb 2026 – May 2026",
    location: "Batangas, Philippines",
    description:
      "Leading product validation, interface mapping, and technical architecture planning for active incubation platforms alongside cross-functional design and engineering teams.",
    tags: ["Product Strategy", "UI/UX Architecture", "Next.js"],
    type: "work",
    iconName: "Briefcase"
  },
  {
    id: "exp-webdev",
    title: "Web Developer & Designer",
    organization: "Independent & Cross-Functional Teams",
    date: "Feb 2025 – Present",
    location: "Batangas, Philippines",
    description:
      "Collaborate with cross-functional teams to translate technical and business requirements into responsive front-end components, UI/UX flows, and production web apps.",
    tags: ["React", "TypeScript", "Figma", "Tailwind CSS"],
    type: "work",
    iconName: "Code2"
  },
  {
    id: "exp-pm",
    title: "Project Manager – Capstone Project",
    organization: "Batangas State University (Responsys)",
    date: "Jun 2025 – Present",
    location: "Lipa City, Batangas",
    description:
      "Managed project timelines, system documentation, and team task assignments to deliver the MDRRMO Padre Garcia incident management platform on schedule.",
    tags: ["Project Management", "Documentation", "Agile"],
    type: "leadership",
    iconName: "Kanban"
  },
  {
    id: "exp-aral",
    title: "ARAL Tutor",
    organization: "ARAL Program (Grades 1–4)",
    date: "Sep – Dec",
    location: "Batangas, Philippines",
    description:
      "Taught children from Grades 1 to 4 how to read and do math, guiding young learners through foundational literacy and numeracy sessions.",
    tags: ["Reading Literacy", "Mathematics", "Grades 1–4", "Tutoring"],
    type: "leadership",
    iconName: "BookOpen"
  }
];

export const educationData = [
  {
    id: "edu-bsu",
    school: "Batangas State University TNEU – Lipa Campus",
    degree: "BS in Information Technology (Major in Service Management)",
    date: "2022 – July 2026",
    location: "Lipa City, Batangas",
    highlight: "GWA: 1.4286 • Dean's Lister (1st – 4th Year)",
    description:
      "Focusing on IT service management, full-stack software engineering, and human-centered UI/UX design systems."
  },
  {
    id: "edu-shs",
    school: "Pansol Integrated National High School",
    degree: "Science, Technology, Engineering, and Mathematics (STEM)",
    date: "Sep 2020 – Jun 2022",
    location: "Padre Garcia / Lipa, Batangas",
    highlight: "Graduated with High Honors",
    description:
      "Built foundational strengths in quantitative logic, algorithmic thinking, and structured science systems."
  }
];

export const honorsAndEventsData: HonorEvent[] = [
  {
    id: "hon-challenge",
    title: "2nd Place – Creative Clicks UI/UX Challenge",
    organization: "CICS – Batangas State University",
    date: "Oct 2025",
    description:
      "Awarded 2nd place among competing university teams for usability, visual hierarchy, and interactive community portal prototyping.",
    category: "award",
    iconName: "Trophy"
  },
  {
    id: "hon-world-innov",
    title: "World Innovation Day Certification",
    organization: "World Innovation Forum",
    date: "Apr 2025",
    description:
      "Earned certification in research paradigms addressing sustainable smart cities and community-focused digital solutions.",
    category: "award",
    iconName: "Award"
  },
  {
    id: "hon-techsynergy",
    title: "Techsynergy: Navigating the Digital Landscape",
    organization: "BatStateU TNEU – Lipa City",
    date: "2025",
    description:
      "Certified participant covering emerging digital technologies, innovation workflows, and modern IT service practices.",
    category: "award",
    iconName: "BadgeCheck"
  },
  {
    id: "evt-jpcs",
    title: "Active Chapter Member",
    organization: "Junior Philippine Computer Society (JPCS) – Lipa",
    date: "Aug 2022 – Jun 2026",
    description:
      "Participated in tech forums, STEM peer sessions, and campus IT initiatives promoting technical literacy and collaboration.",
    category: "event",
    iconName: "Users"
  },
  {
    id: "evt-expo",
    title: "Techno SDG Exposition – Junior",
    organization: "Batangas State University",
    date: "Oct 2025",
    description:
      "Ideated and co-designed a sustainable community tool aligned with UN Sustainable Development Goals for resilient cities.",
    category: "event",
    iconName: "Globe"
  },
  {
    id: "evt-bitcon",
    title: "BITCON IoT & Future Tech Participant",
    organization: "Lipa Academy Sports & Tech Convention",
    date: "Apr 2025",
    description:
      "Attended technical sessions on Internet of Things (IoT), microservice architectures, and edge computing patterns.",
    category: "event",
    iconName: "Cpu"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    description: "Modern frameworks and UI languages for responsive, accessible web apps.",
    skills: ["TypeScript", "JavaScript (ES6+)", "React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
    iconName: "Code2"
  },
  {
    name: "Backend & Databases",
    description: "Server-side runtimes, APIs, and relational/cloud databases.",
    skills: ["Node.js", "Python (Flask)", "PHP", "PostgreSQL", "MySQL / SQL", "Firebase", "REST APIs"],
    iconName: "Database"
  },
  {
    name: "Design & UX",
    description: "Prototyping and design systems for cohesive, human-centered products.",
    skills: ["Figma", "Canva", "UI/UX Prototyping", "Design Systems", "Wireframing", "Responsive Design"],
    iconName: "Framer"
  },
  {
    name: "Tools & Practices",
    description: "Version control, deployment platforms, and engineering quality standards.",
    skills: ["Git", "GitHub", "Vercel", "Accessibility (A11y)", "SEO", "Project Management"],
    iconName: "Settings"
  }
];
