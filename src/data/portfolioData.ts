export interface Project {
  title: string;
  description: string;
  tags: string[];
  url: string;
  liveUrl?: string;
  githubUrl: string;
  image: string;
  category: 'web' | 'mobile' | 'design';
  features: string[];
  guideSteps: { title: string; desc: string }[];
  repoStats: {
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
  type: 'milestone' | 'academic' | 'work' | 'event';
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
  title: "Product & Innovation Lead / Full Stack Developer",
  subTitle: "Web Developer & Creative Designer",
  bio: "I craft clean, accessible, and performant digital experiences for startups and brands worldwide. Currently pursuing a Bachelor of Science in Information Technology at Batangas State University Lipa Campus, specializing in Service Management.",
  location: "Padre Garcia, Batangas, Philippines",
  email: "lacernakingjeromep@gmail.com",
  linkedin: "https://www.linkedin.com/in/king-jerome-lacerna-6a586334a",
  github: "https://github.com/kingjrm",
  resumeUrl: "/Resume - King Jerome P. Lacerna.pdf",
  gwa: "1.42",
  gwaDetails: "Dean's Lister • 3.5+ Year Honors. Expected Graduation: July 2026",
  semesters: [
    { name: "1st Year • 1st Sem", gwa: "1.52", status: "Outstanding" },
    { name: "1st Year • 2nd Sem", gwa: "1.48", status: "Outstanding" },
    { name: "2nd Year • 1st Sem", gwa: "1.38", status: "President's List Equivalent" },
    { name: "2nd Year • 2nd Sem", gwa: "1.40", status: "Outstanding" },
    { name: "3rd Year • 1st Sem", gwa: "1.35", status: "President's List Equivalent" },
    { name: "3rd Year • 2nd Sem", gwa: "1.32", status: "President's List Equivalent" },
    { name: "4th Year • 1st Sem", gwa: "1.42", status: "Outstanding" }
  ]
};

export const projectsData: Project[] = [
  {
    title: "Bookside",
    description: "Bookside Street is a transaction-aware peer-to-peer textbook marketplace where book deals are transparent, secure, and accessible for university students.",
    tags: ["TypeScript", "React", "Tailwind CSS", "Marketplace"],
    url: "https://bookside.st",
    liveUrl: "https://bookside.st",
    githubUrl: "https://github.com/kingjrm/Bookside-Marketplace",
    image: "/assets/images/Bookside.jpg",
    category: "web",
    features: [
      "Secure peer-to-peer textbook marketplace registry",
      "Interactive escrow transaction and delivery trackers",
      "Real-time P2P messaging with shipping quotes",
      "Auto catalog recommendations via camera ISBN scans"
    ],
    guideSteps: [
      { title: "Discover Books", desc: "Filter books, find syllabi matches, and check regional textbook inventories." },
      { title: "Seller Negotiation", desc: "Chat with students to negotiate book states and discuss delivery options." },
      { title: "Escrow Checkout", desc: "Submit payments which remain protected until books are received and checked." },
      { title: "Escrow Release", desc: "Inspect books and finalize operations, sending balances instantly to sellers." }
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
    title: "Responsys • MDRRMO Padre Garcia",
    description: "An incident management and disaster response system designed for the MDRRMO of Padre Garcia, enabling citizens to report emergencies and allowing dispatchers to coordinate rapid units in real-time.",
    tags: ["Figma", "Design System", "React", "Node.js"],
    url: "https://www.figma.com/design/lVszmaSnQdLW7cx2S8srut/MDRRMO-Capstone?node-id=0-1",
    liveUrl: "https://responsysgarcia.com",
    githubUrl: "https://github.com/kingjrm/Responsys-MDRRMO",
    image: "/assets/images/responsysFigma.jpg",
    category: "web",
    features: [
      "One-tap emergency reporting with instant coordinate drop",
      "Centralized dispatcher panel overlaying GPS incident maps",
      "Drag-and-drop responder crew dispatch controls",
      "Real-time event timelines and emergency radio telemetry logs"
    ],
    guideSteps: [
      { title: "Crisis Report", desc: "Citizens file reports, upload visual files, and drop geographic emergency pins." },
      { title: "Dispatcher Alarm", desc: "The Padre Garcia command center rings and plots alerts on full-screen maps." },
      { title: "Unit Routing", desc: "Dispatchers verify details and assign nearby MDRRMO units via drag-and-drop routing." },
      { title: "Responder Portal", desc: "Crews receive dispatch coordinates and log updates from cellular devices." }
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
    description: "A comprehensive On-the-Job Training tracking application for monitoring student progress, managing daily logs, and facilitating communication between trainees, supervisors, and coordinators.",
    tags: ["Figma", "Design System", "Product Management"],
    url: "https://www.figma.com/design/SdRPGA0j5V7RWUEyJmgBN7/OJT-Organizer?node-id=0-1",
    githubUrl: "https://github.com/kingjrm/OJT-Organizer",
    image: "/assets/images/ojtFigma.jpg",
    category: "design",
    features: [
      "Real-time student hour logging & supervisor approvals",
      "Dynamic dashboard for coordinator analytics tracking",
      "Interactive timesheet generation with certified export modes",
      "Structured trainee onboarding and progress logging"
    ],
    guideSteps: [
      { title: "Explore Blueprint", desc: "Open the Figma link to examine interactive dashboard layouts, user flows, and wireframes." },
      { title: "Trainee Hours Logging", desc: "Students input completed daily tasks, check-in timestamps, and request manager authorization." },
      { title: "Supervisor Approval", desc: "Supervisors view instant requests to sign off on student logged hours and rate performance." },
      { title: "Analytics Dashboard", desc: "Coordinators track BSU requirements progress, check overall status, and verify documents." }
    ],
    repoStats: {
      stars: 14,
      forks: 3,
      watchers: 5,
      languages: [
        { name: "Figma Canvas", percent: 75 },
        { name: "Framer Proto", percent: 25}
      ]
    }
  },
  {
    title: "Jawibi App",
    description: "Jawibi is a mobile ordering system with dual admin and customer interfaces, primarily designed to help food establishments track sales and manage table orders efficiently.",
    tags: ["React Native", "Expo", "JavaScript", "Admin Dashboard"],
    url: "#",
    githubUrl: "https://github.com/kingjrm/Jawibi-Ordering-System",
    image: "/assets/images/jawibi.jpg",
    category: "mobile",
    features: [
      "Intuitive customer ordering menu with customizable options",
      "Real-time dashboard matching table notifications",
      "Detailed admin panels tracking daily sales analytics",
      "Instant thermal printer integration for order receipts"
    ],
    guideSteps: [
      { title: "Application Launch", desc: "Start the ordering system app on Android or iOS simulators via Expo Go client." },
      { title: "Menu Selection", desc: "Select categories, choose custom side dishes, and add items into the active cart." },
      { title: "Table Checkout", desc: "Confirm your table code, submit payments (Gcash/Cash), and request kitchen processing." },
      { title: "Kitchen Display", desc: "Admins track incoming queues, update cook states, and process thermal printouts." }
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
    title: "LibraLink • BSU Lipa",
    description: "High-fidelity digital library management blueprint designed for Batangas State University - Lipa Campus, featuring student check-ins and borrowing automation.",
    tags: ["Figma", "UI/UX", "Responsive", "Library System"],
    url: "https://www.figma.com/design/IVB1rvkB3edy6krUrvnA86/High-Fidelity-Wireframe-Libralink?node-id=0-1",
    githubUrl: "https://github.com/kingjrm/LibraLink-LMS",
    image: "/assets/images/libralinkFigma.jpg",
    category: "design",
    features: [
      "Automated borrowing ledger and overdue book penalty trackers",
      "QR-code student check-in access gateway",
      "Comprehensive BSU library catalog inventory",
      "Dynamic librarian dashboard for rapid book checkouts"
    ],
    guideSteps: [
      { title: "Interactive Wireframe", desc: "Access high-fidelity BSU library designs on Figma. Experience responsive layouts." },
      { title: "Access Logging", desc: "Students scan QR entry tickets to register attendance instantly inside study areas." },
      { title: "Book Searching", desc: "Look up available book volumes, check inventory states, and queue borrowing slips." },
      { title: "Librarian Checkin", desc: "Confirm slips by scanning barcodes, log borrowing logs, and calculate return dates." }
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
    title: "School Skill",
    description: "A Learning Management System (LMS) designed to function like Google Classroom, providing tools for educators and students to collaborate, share learning items, and track grades.",
    tags: ["Figma", "Vue.js", "Firebase", "LMS"],
    url: "https://www.figma.com/design/OpoVtpDbcDGxogNj0RdGrA/School-Skill",
    githubUrl: "https://github.com/kingjrm/School-Skill",
    image: "/assets/images/SchoolSkill.png",
    category: "design",
    features: [
      "Dynamic virtual class spaces with integrated access codes",
      "Assignment deadlines tracking with calendar widgets",
      "Flexible quizzes builder and student automatic grading curves",
      "Interactive social feed supporting resource uploads"
    ],
    guideSteps: [
      { title: "Classroom Access", desc: "Students join teacher channels by keying in unique LMS security codes." },
      { title: "Resources Sharing", desc: "Teachers write updates, post course materials, and trigger discussions." },
      { title: "Submitting Homework", desc: "Students complete questionnaires, upload documents, and track deadlines." },
      { title: "Teacher Grading", desc: "Teachers grade submissions, write feedback, and export scores spreadsheets." }
    ],
    repoStats: {
      stars: 13,
      forks: 2,
      watchers: 3,
      languages: [
        { name: "Vue", percent: 65 },
        { name: "Firebase", percent: 25 },
        { name: "Tailwind", percent: 10 }
      ]
    }
  },
  {
    title: "My Diary",
    description: "A secure, client-side encrypted personal journaling system that helps users record thoughts, track daily moods, and review visual emotional progress timelines.",
    tags: ["JavaScript", "HTML5", "CSS3", "Encryption"],
    url: "https://yellowgreen-shark-241679.hostingersite.com",
    liveUrl: "https://yellowgreen-shark-241679.hostingersite.com",
    githubUrl: "https://github.com/kingjrm/My-Thoughts",
    image: "/assets/images/diaryApp.jpg",
    category: "web",
    features: [
      "Secure client-side diary entry encryption",
      "Mood trackings with monthly visual correlation analytics",
      "Flexible rich text diary builder with markdown tools",
      "Warm premium theme presets adapting to reading comfort"
    ],
    guideSteps: [
      { title: "New Reflections", desc: "Initiate blank pages. Tag records with visual mood icons for statistics tracking." },
      { title: "Diary Formatting", desc: "Apply blockquotes, highlights, bullet lists, or embed inline snapshots." },
      { title: "Correlations Plotting", desc: "View monthly analytics illustrating mood histograms and word counters." },
      { title: "Encrypted Export", desc: "Download entries as local encrypted files, ensuring complete reading privacy." }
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
    title: "InventoryBox (Admin)",
    description: "An asset registry and warehouse manager designed for administrators to track stock SKU counts, storage locations, and automated purchase requests.",
    tags: ["Python", "Flask", "Figma", "Inventory System"],
    url: "https://www.figma.com/design/oFwmxHmlpeE0EDAyYVaEZ6/InventoryBox",
    githubUrl: "https://github.com/kingjrm/InventoryBox",
    image: "/assets/images/inventoryBox.jpg",
    category: "design",
    features: [
      "Live SKU tracker dashboards with instant low-stock indicators",
      "Supplier ledger integrations and auto purchase drafts",
      "Multi-location storage bins and allocations tracking",
      "Batch printout utility for catalog QR codes"
    ],
    guideSteps: [
      { title: "Asset Registry", desc: "Populate details, set SKU prefixes, write tags, and input baseline counts." },
      { title: "Barcode Scanning", desc: "Log stock items in/out instantly by scanning barcodes using connected cameras." },
      { title: "Purchase Order", desc: "Draft restock requests, email suppliers, and track incoming shipments." },
      { title: "Inventory Count", desc: "Export PDF sheets, execute physical inventory checks, and adjust balances." }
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
    description: "High-precision geographic meteorology mobile application utilizing OpenWeatherMap APIs, featuring 7-day visual predictions and adaptive weather themes.",
    tags: ["Kotlin", "Android SDK", "REST API", "Weather API"],
    url: "https://www.figma.com/design/JmpNFi8whNb84iDYHvU1Nq/Weather-App",
    githubUrl: "https://github.com/kingjrm/Modern-Weather",
    image: "/assets/images/weatherApp.jpg",
    category: "mobile",
    features: [
      "High-precision geographic meteorology using OpenWeather APIs",
      "Adaptive gradient layers matching regional times and seasons",
      "7-day predictions visual charts showing humidity trends",
      "Multi-city bookmarked dashboard cycling metric widgets"
    ],
    guideSteps: [
      { title: "Credentials Hook", desc: "Input OpenWeatherMap API credentials inside environment configuration variables." },
      { title: "Location Access", desc: "Grant coordinate queries to trigger meteorology downloads for active locations." },
      { title: "Detailed Analytics", desc: "Expand info panels to verify wind indices, UV indicators, and air qualities." },
      { title: "Cycle Pinned Cities", desc: "Swipe screens horizontally to inspect conditions in different target capitals." }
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
    title: "Product & Innovation Lead (Internship)",
    organization: "Tech Executive Labs I.T. Solutions",
    date: "2025 - Present",
    location: "Batangas, Philippines",
    description: "Leading product validation, interface mapping, and tech architecture strategies for active incubation platforms. Collaborating with cross-functional design and engineering units.",
    type: "work",
    iconName: "Briefcase"
  },
  {
    id: "exp-challenge",
    title: "2nd Place Winner - Creative Clicks UI/UX Challenge",
    organization: "College of Informatics and Computing Sciences (CICS) - BatStateU",
    date: "Oct 2025",
    description: "Designed and prototyped an intuitive community portal. Secured 2nd place out of competitive university teams for design alignment, ease of use, and visual systems.",
    type: "event",
    iconName: "Trophy"
  },
  {
    id: "exp-expo",
    title: "Techno SDG Exposition Participant",
    organization: "Batangas State University",
    date: "Oct 2025",
    description: "Ideated and co-designed a digital sustainable community tool mapping to the UN Sustainable Development Goals (SDG) for sustainable cities.",
    type: "event",
    iconName: "Globe"
  },
  {
    id: "exp-jpcs",
    title: "Active Chapter Member",
    organization: "Junior Philippine Computer Society (JPCS) - Lipa Chapter",
    date: "Aug 2022 - Jun 2026",
    description: "Collaborated in chapter tech forums, STEM tutoring meetups, and open-source seminars. Promoted information technology literacy in the community.",
    type: "academic",
    iconName: "Users"
  },
  {
    id: "exp-bitcon",
    title: "BITCON IoT & Future Tech Participant",
    organization: "Lipa Academy Sports & Tech Convention",
    date: "Apr 2025",
    description: "Attended core lectures on Internet of Things (IoT), micro-services architectures, and serverless edge configurations.",
    type: "event",
    iconName: "Cpu"
  },
  {
    id: "exp-world-innov",
    title: "World Innovation Day Certification",
    organization: "World Innovation Forum",
    date: "Apr 2025",
    description: "Acquired certification in research paradigms addressing sustainable smart cities and community green technologies.",
    type: "event",
    iconName: "Award"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    description: "Languages and styling tools used to build modern, fluid, and responsive user interfaces.",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React", "Next.js (App Router)", "Tailwind CSS"],
    iconName: "Code2"
  },
  {
    name: "Backend & Databases",
    description: "Server-side tech and databases for managing transactions, user state, and API routing.",
    skills: ["PHP", "MySQL / SQL", "Node.js", "Python (Flask)", "REST APIs", "Firebase"],
    iconName: "Database"
  },
  {
    name: "Design & UX",
    description: "Design tools and principles utilized to create premium, accessible high-fidelity prototypes.",
    skills: ["Figma", "Canva", "UI/UX Prototyping", "Design Systems", "Responsive Layouts", "Aesthetic Mapping"],
    iconName: "Framer"
  },
  {
    name: "Tools & Practices",
    description: "Version control tools, hosting platforms, and development standards that guarantee speed and quality.",
    skills: ["Git", "GitHub", "Vercel / Hosting", "npm / package systems", "SEO Best Practices", "Accessibility (A11y)"],
    iconName: "Settings"
  }
];
