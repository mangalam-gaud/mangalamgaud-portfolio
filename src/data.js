/**
 * Single source of truth for the deployed host: canonical URLs, OG tags and
 * JSON-LD. Swap this to https://mangalamgaud.dev once the domain is live, and
 * mirror the change in index.html, public/sitemap.xml and public/robots.txt.
 */
export const siteUrl = "https://mangalamgaud.vercel.app";

export const profile = {
  name: "Mangalam Rajkeshkar Gaud",
  title: "Systems & Security Engineer — Distributed Platforms · Edge AI · IoT",
  subtitle: "B.Sc. Information Technology (Peak 9.01 SGPA) · Mumbai, India",
  location: "Kandivali East, Mumbai, Maharashtra",
  phone: "+91 8591681592",
  email: "manglamgaud@gmail.com",
  github: "https://github.com/mangalam-gaud",
  linkedin: "https://www.linkedin.com/in/mangalam-gaud-86a7ba31a",
  instagram: "https://www.instagram.com/mangalam_gaud/",
  x: "https://x.com/mangalam_gaud",
  bio:
    "B.Sc. Information Technology student (Peak 9.01 SGPA) who builds and breaks software across web, Linux and embedded systems. Ships full-stack architectures with React 19, Express, PostgreSQL and Redis (architect of KES LMS serving 10,000+ daily learners), and develops security tooling in Python on Kali/Ubuntu — wireless auditing, encrypted air-gapped file transfer and peer-to-peer messaging. Lead developer of Drishtipath, an assistive spatial perception system for Divyangjan recognized at CIIE (1st Place) and the Avishkar Research Convention.",
  /** Two-line version for the resume header — plain, human, grounded facts. */
  resumeSummary:
    "Final-year B.Sc. IT student in Mumbai (Peak SGPA 9.01) and open-source developer seeking entry-level Software, Security, Full-Stack, Database, or IoT roles. Built the KES LMS platform serving 10,000+ daily learners and led Drishtipath assistive hardware to 1st Place at CIIE AI Innovation.",
};

export const skills = [
  {
    category: "Programming",
    items: ["Java", "Python", "C", "C++", "JavaScript", "TypeScript", "SQL", "PL/SQL"],
  },
  {
    category: "Security",
    items: [
      "aircrack-ng", "hashcat", "hcxtools", "reaver", "bully", "airodump-ng",
      "monitor mode", "packet injection", "MAC randomisation",
      "AES-256-GCM", "Web Crypto API", "JWT", "RBAC", "CSRF protection", "rate limiting",
    ],
  },
  {
    category: "Linux & Networking",
    items: [
      "Debian/Ubuntu", "Kali Linux", "ip link", "NetworkManager", "systemd services",
      "VPC subnetting", "NAT", "security groups", "IAM", "STUN/TURN", "WebRTC",
    ],
  },
  {
    category: "Web & Backend",
    items: ["React", "React 19", "Node.js", "Express.js", "JSP", "Servlets", "JDBC", "PHP", "REST APIs"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Oracle SQL", "SQL*Plus"],
  },
  {
    category: "Cloud & Tools",
    items: ["AWS EC2", "AWS VPC", "Git", "GitHub", "Tomcat", "Apache/XAMPP", "VirtualBox", "VS Code", "Arduino IDE"],
  },
];

/**
 * Every project is shown on the site. `resumeProjects` below picks the four
 * that both resume formats print, so the PDF and the PNG never drift apart.
 */
export const projects = [
  {
    id: "stratavex",
    title: "Stratavex",
    subtitle: "Wireless Mine Strata Monitoring & Early Warning",
    stack: ["RP2040", "LoRa 865 MHz", "ADXL345", "VL53L0X", "Raspberry Pi 5", "PostGIS"],
    image: "/projects/stratavex.jpg",
    facts: "Team ID 165443 · RP2040 + Sub-GHz LoRa",
    link: "https://github.com/mangalam-gaud/Stratavex",
    demo: "https://coal-crushers.vercel.app/",
    video: "https://youtu.be/h-IpWhzkaA0?si=ByJxhbbn3g6pUzAg",
    featured: true,
    pipeline: [
      "RP2040 Edge Node (ADXL345 · VL53L0X · MiCS-5524 · BME280)",
      "Sub-GHz LoRa 865–867 MHz (SF10–SF12)",
      "Raspberry Pi 5 Gateway (Local ML + 12 V Siren + SQLite)",
      "PostgreSQL / PostGIS Dashboard",
    ],
    description:
      "Cyber-physical wireless mesh platform for underground coal mines, engineered for Indian geo-mining conditions under Smart India Hackathon 2026 (problem statement SIH26025, Team Coal Crushers — Team ID 165443). Roof-anchored RP2040 nodes monitor strata convergence, micro-tilt, CO/VOC gas venting, and temperature/humidity, transmitting over Sub-GHz 865–867 MHz LoRa to a Raspberry Pi 5 section gateway. The gateway scores risk locally with zero cloud dependency to trigger a physical 12 V evacuation siren, while persisting telemetry in SQLite and syncing to a PostgreSQL/PostGIS compliance dashboard.",
    highlights: [
      "Built an RP2040 edge node drawing 15–40 mA on a 3.2 V LiFePO4 cell with TP5000 charging inside an IP68 flameproof cast-aluminium enclosure",
      "Wired ADXL345 micro-tilt (>2.5 g wake-on-shake), VL53L0X ToF roof convergence, MiCS-5524 CO/VOC, and BME280 sensors",
      "Ran Sub-GHz LoRa on the 865–867 MHz ISM band (SF10–SF12) through tunnel bends without Wi-Fi or cellular signal",
      "Set up a Raspberry Pi 5 gateway for local ML risk scoring and a 12 V siren relay, keeping 0% packet loss with SQLite store-and-forward",
      "Backed the dashboard with PostgreSQL/PostGIS enforcing DGMS 30 m spacing and 10 mm/m strain limits",
    ],
  },
  {
    id: "kes-lms",
    title: "KES LMS",
    subtitle: "College Learning Management System",
    stack: ["React 18", "TypeScript", "Express", "PostgreSQL", "Redis"],
    image: "/projects/kes-lms.jpg",
    facts: "3 portals · 25 tests · offline PWA",
    link: "https://github.com/mangalam-gaud/kes-lms",
    featured: true,
    pipeline: [
      "React 18 + TypeScript PWA (Admin · Teacher · Student)",
      "Express.js API + Role-Based Access Control",
      "Redis Caching Tier",
      "PostgreSQL (Automated Backups on Debian/Ubuntu)",
    ],
    description:
      "Full-stack institutional learning management system engineered for K.E.S. Shroff College, serving 10,000+ daily learners across dedicated Admin, Faculty, and Student portals. Covers attendance tracking, assignment workflows, online examinations, and course material distribution with role-based access control, real-time notifications, offline PWA support, Redis caching, and automated PostgreSQL backups on Debian/Ubuntu bare metal.",
    highlights: [
      "Built admin, faculty, and student portals with role-based access control, real-time notifications, and offline PWA support for 10,000+ daily learners",
      "Set up automated PostgreSQL backups, Redis caching, and 25 automated tests on Debian/Ubuntu bare metal",
    ],
  },
  {
    id: "mg-fi",
    title: "mg-fi",
    subtitle: "Automated Wireless Security Auditing Suite",
    stack: ["Python", "Kali Linux", "aircrack-ng", "hashcat"],
    image: "/projects/mg-fi.jpg",
    facts: "3-phase attack loop · 60s discovery scan",
    link: "https://github.com/mangalam-gaud/mg-fi",
    featured: true,
    pipeline: [
      "ip link MAC Randomisation + Monitor Mode",
      "60s airodump-ng CSV Discovery & Ranking",
      "3-Phase Loop (bully · reaver · Handshake Capture)",
      "aircrack-ng / hashcat + NetworkManager Restore",
    ],
    description:
      "Python wireless security auditing suite built on Kali Linux for authorised penetration testing, orchestrating discovery, handshake capture, and offline key recovery from a single terminal interface. Automates monitor-mode setup and MAC randomisation via ip link, ranks nearby access points from 60-second airodump-ng CSV scans, executes a 3-phase audit loop (bully, reaver, handshake capture) with hashcat/aircrack-ng, and cleanly restores NetworkManager on exit.",
    highlights: [
      "Wrote a 3-phase wireless audit loop (bully, reaver, handshake capture) in Python with live cracking progress",
      "Parsed airodump-ng CSV output into a ranked target table after a 60-second scan",
      "Added MAC randomisation via ip link, monitor-mode setup, and clean NetworkManager restore on exit",
    ],
  },
  {
    id: "drishtipath",
    title: "Drishtipath",
    subtitle: "Assistive Navigation for Divyangjan",
    stack: ["ESP32", "BLE", "LoRa SX127x", "VL53L1X", "nRF (V3)"],
    image: "/projects/drishtipath/drishtipath-v2.jpeg",
    localVideo: "/projects/drishtipath/drishtipath-v2.mp4",
    gallery: [
      {
        src: "/projects/drishtipath/drishtipath-v2.jpeg",
        label: "Version 2 — 3D-Printed LoRa SX127x Transceiver & Wearable",
      },
      {
        src: "/projects/drishtipath/drishtipath-v1.jpeg",
        label: "Version 1 — ESP32 BLE & Ultrasonic Wrist Wearable Prototype",
      },
    ],
    facts: "First place, CIIE · Avishkar Cat. 5 finalist",
    link: "https://github.com/mangalam-gaud/drishtipath",
    featured: true,
    pipeline: [
      "V1: ESP32 BLE Beacons + RSSI + Buzzer Alerts",
      "V2: ESP32-C3 Mini + LoRa SX127x (RFM95) + VL53L1X ToF",
      "V3: Compact Modular Wearable on nRF (In Progress)",
    ],
    description:
      "Assistive spatial navigation platform for Divyangjan (persons with disabilities) designed to help users identify locations and navigate unfamiliar public spaces such as railway stations, campuses, and hospitals independently. Led from V1 (ESP32 BLE beacons, RSSI proximity estimation, wearable buzzer alerts) to V2 (ESP32-C3 Mini, LoRa SX127x RFM95 transceivers, VL53L1X time-of-flight distance sensing), with V3 in development on nRF. Won 1st Place at CIIE AI Innovation and reached the Avishkar 2025 Research Convention Finals.",
    highlights: [
      "Won 1st Place at CIIE AI Innovation and reached Avishkar 2025 Finals (Engineering & Technology, Undergraduate)",
      "Built V1 on ESP32 using BLE beacons, RSSI proximity estimation, and wearable buzzer alerts for railway coach detection",
      "Upgraded V2 to LoRa SX127x (RFM95) links with ESP32-C3 Mini and VL53L1X time-of-flight distance sensing; V3 in progress on nRF",
    ],
  },
  {
    id: "datatransfer",
    title: "Mangaud Data Transfer",
    subtitle: "Air-Gapped Optical Transfer Protocol",
    stack: ["React 19", "TypeScript", "AES-256-GCM", "QR streaming"],
    image: "/projects/datatransfer.jpg",
    facts: "AES-256-GCM · 100% client-side",
    link: "https://github.com/mangalam-gaud/mangaud-datatransfer",
    demo: "https://mangaud-datatransfer.vercel.app/",
    featured: true,
    pipeline: [
      "Browser Memory Compression + CRC32 Integrity",
      "AES-256-GCM Per-Transfer Encryption",
      "Chunked QR Stream Pre-Rendered Frame Cache",
      "Optical Camera Reconstruction (Zero Network)",
    ],
    description:
      "Zero-trust optical file transfer system designed for air-gapped machines where Wi-Fi, Bluetooth, USB drives, and cloud relays are unavailable or prohibited. Payloads are compressed in browser memory, encrypted client-side with per-transfer AES-256-GCM keys and CRC32 integrity checks, serialised into a pre-rendered animated QR stream, and reconstructed optically by a second device's camera.",
    highlights: [
      "Built 100% client-side AES-256-GCM encryption with per-transfer keys and CRC32 checks — nothing leaves browser memory",
      "Added chunked, compressed QR streaming with a pre-rendered frame cache for steady optical transfer speed",
    ],
  },
  {
    id: "support-system",
    title: "Mangaud Support System",
    subtitle: "Student Support Ticket Platform",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    image: "/projects/support-system.jpg",
    facts: "JWT + RBAC · 3 MB uploads",
    link: "https://github.com/mangalam-gaud/support-system",
    featured: false,
    pipeline: [
      "React Student / Worker / Admin Portals (3 MB Uploads)",
      "Express + JWT + RBAC + CSRF + Rate Limiting",
      "Groq / Llama 3.3 Assistant + Offline FAQ Fallback",
      "MongoDB Persistent Ticket & Chat Storage",
    ],
    description:
      "MERN-stack student support-desk platform enabling students to raise tickets with image attachments (up to 3 MB) and staff to resolve them through role-based Worker and Admin portals with completion proof. Hardened with JWT authentication, RBAC, bcrypt password hashing, CSRF checks, Helmet headers, rate limiting, and 15-minute idle logout, plus a Groq/Llama 3.3 assistant with an offline FAQ fallback.",
    highlights: [
      "JWT auth, RBAC, bcrypt hashing, CSRF checks, Helmet headers, rate limiting and 15-minute idle logout",
      "AI chatbot (Groq / Llama 3.3) with an offline FAQ fallback and persistent conversation history",
      "Attachment uploads up to 3 MB with worker completion proof",
    ],
  },
  {
    id: "mangaud-chatting",
    title: "MANGAUD Chat",
    subtitle: "Encrypted Peer-to-Peer Messenger",
    stack: ["JavaScript", "WebRTC", "PeerJS", "Web Crypto"],
    image: "/projects/mangaud-chatting.jpg",
    facts: "AES-256-GCM · zero persistence",
    link: "https://github.com/mangalam-gaud/mangaud-chatting",
    demo: "https://mangaud-chatting.vercel.app/",
    featured: false,
    pipeline: [
      "Web Crypto API (AES-256-GCM + Per-Message Random IV)",
      "PeerJS Direct WebRTC Data Channels",
      "STUN / TURN NAT Traversal + Host Controls",
      "Ephemeral Tab Memory (Zero Storage)",
    ],
    description:
      "Serverless encrypted peer-to-peer messenger built with WebRTC (PeerJS) and the browser Web Crypto API for private, ephemeral rooms with zero server-side persistence. Every message is encrypted end-to-end with AES-256-GCM and a per-message random IV over direct STUN/TURN-traversed data channels, keeping zero localStorage, IndexedDB, or cookie history so closing the tab permanently clears the session.",
    highlights: [
      "Direct WebRTC data channels via PeerJS with STUN/TURN NAT traversal",
      "Per-message random IVs; no localStorage, IndexedDB or cookies — closing the tab destroys history",
      "Host controls for a live user list, IP blocking and host transfer; installable as a PWA",
    ],
  },
  {
    id: "collegehub",
    title: "Mangaud CollegeHub",
    subtitle: "College Management System",
    stack: ["Java", "JSP", "Servlets", "JDBC", "MySQL", "Tomcat"],
    image: "/projects/collegehub.jpg",
    facts: "10 modules · role-based access",
    link: "https://github.com/mangalam-gaud/collegeHub",
    featured: false,
    pipeline: [
      "JSP / Servlets Multi-Role UI (10 Academic Modules)",
      "Session Protections + CSRF + Login Rate Limiting",
      "JDBC Prepared Statements -> MySQL Database",
      "Apache Tomcat WAR Build & Health Check",
    ],
    description:
      "Multi-role college management application with modules covering academics, attendance, marks, fees, library, hostel, transport, leave, messaging and grievances.",
    highlights: [
      "JDBC-based database access with prepared statements and role-based access",
      "Session protections, CSRF checks and login rate limiting",
      "Windows launch workflow: database prep, WAR build/deploy to Tomcat, health check",
    ],
  },
  {
    id: "banking-console",
    title: "Mangaud Banking Console",
    subtitle: "Full-Stack Banking Demonstration",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    image: "/projects/banking-console.jpg",
    facts: "6 domains · audit logging",
    link: "https://github.com/mangalam-gaud/mangaud-banking-console",
    featured: false,
    pipeline: [
      "React + TypeScript Role Dashboards (6 Domains)",
      "Node.js / Express + JWT + Request Validation",
      "Audit Logging + Automated Test/Build Workflows",
      "MongoDB Persistence (Demo Only)",
    ],
    description:
      "Full-stack banking demonstration with role-specific dashboards and workflows for accounts, cards, loans, deposits, payments and notifications.",
    highlights: [
      "JWT-based authentication, permission checks and request validation",
      "Audit logging and automated test/build workflows",
      "Portfolio demonstration only — not a production banking system",
    ],
  },
  {
    id: "smart-influencing",
    title: "Smart-Influencing",
    subtitle: "Brand & Creator Marketplace · AWS VPC Architecture",
    stack: ["PHP", "MySQL", "JavaScript", "AWS EC2", "VPC", "IAM"],
    image: "/projects/smart-influencing.jpg",
    facts: "Two-sided marketplace · AWS VPC & JWT",
    link: "https://github.com/mangalam-gaud/Smart-Influencing",
    featured: false,
    pipeline: [
      "Two-Sided Brand & Creator Dashboards (PHP / JS)",
      "AWS EC2 Public Web Tier + IAM + Security Groups",
      "JWT Auth + Prepared Queries + NAT Routing",
      "MySQL Isolated in Private VPC Subnet",
    ],
    description:
      "Two-sided brand and creator marketplace featuring separate role-based dashboards, deployed on a segmented AWS VPC with a public-facing web tier and private database subnet isolation.",
    highlights: [
      "Built two-sided campaign workflows, messaging, and wallet features with JWT auth, password hashing, and prepared MySQL queries",
      "Configured AWS VPC with public/private subnets, security groups, IAM roles, and NAT routing to isolate the database",
    ],
  },
  {
    id: "keshavi",
    title: "Keshavi Tutorial Website",
    subtitle: "Tutorial Class Website",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/projects/keshavi.jpg",
    facts: "Live site · community project",
    link: "https://github.com/mangalam-gaud/keshavi-tutorial",
    demo: "https://keshavi-tutorial.netlify.app/pages/",
    featured: false,
    pipeline: [
      "Static HTML5 + CSS3 + Vanilla JavaScript",
      "Multi-Page Navigation -> Netlify Hosting",
    ],
    description:
      "Tutorial-class website built and deployed as a college community-engagement project.",
    highlights: ["Lightweight front end", "Clear navigation using core web technologies"],
  },
  {
    id: "age-calculator",
    title: "Age Calculator",
    subtitle: "Precision Age & Life Analytics",
    stack: ["HTML", "CSS", "JavaScript", "GSAP"],
    image: "/projects/age-calculator.jpg",
    facts: "Live · planet ages · share cards",
    link: "https://github.com/mangalam-gaud/age-calculator",
    demo: "https://agecalculator-mangaud.netlify.app/",
    featured: false,
    pipeline: [
      "Vanilla JS Real-Time Age & Life-Progress Engine",
      "GSAP Motion + Web Speech API Multi-Language",
      "HTML5 Canvas Shareable Milestone Card Export",
    ],
    description:
      "Static age calculator that reports exact age down to the second, plus life statistics, planetary ages, milestone cards and a countdown to the next birthday.",
    highlights: [
      "Live age breakdown with next-birthday countdown, life-progress ring and solar-system ages",
      "Shareable age-card image generated in-canvas with theme and message options",
      "Accessibility-first vanilla build: skip link, live regions, keyboard shortcuts and multi-language speech output",
    ],
  },
];

/** The four projects both resume formats print, in the order they appear. */
const resumeOrder = ["mg-fi", "drishtipath", "mangaud-chatting", "support-system"];
export const resumeProjects = resumeOrder
  .map((id) => projects.find((p) => p.id === id))
  .filter((p) => p !== undefined);

/** The three projects the home page shows, in the order they appear. */
const homeOrder = ["drishtipath", "stratavex", "mangaud-chatting"];
export const homeProjects = homeOrder
  .map((id) => projects.find((p) => p.id === id))
  .filter((p) => p !== undefined);

export const experience = [
  {
    role: "Open-Source Developer",
    org: "GitHub (github.com/mangalam-gaud)",
    period: "2024 – Present",
    description:
      "Build and maintain open-source tools including mg-fi (Python wireless auditing), air-gapped AES-256-GCM QR file transfer, zero-storage WebRTC chat, and ESP32/LoRa prototypes.",
  },
  {
    role: "Team Lead",
    org: "Coal Crushers — Smart India Hackathon 2026",
    period: "2026 – Present",
    description:
      "Lead team Coal Crushers (Team ID 165443) for Smart India Hackathon 2026 (SIH26025), building Stratavex: an underground mine strata monitoring platform using Sub-GHz LoRa sensors and local ML risk scoring. Shortlisted in the SPOC round; idea submitted and awaiting results.",
  },
  {
    role: "Technical & Academic Tutor",
    org: "Keshavi Tutorial",
    period: "2024 – Present",
    description:
      "Teach SSC Mathematics, Science, and FYJC/SYJC Information Technology; help students debug code, understand SQL/databases, and build problem-solving habits.",
  },
  {
    role: "Core Organising Committee Member",
    org: "IndiaNext Hackathon",
    period: "2025",
    description:
      "Handled event logistics, participant registration, and mentor coordination during the hackathon.",
  },
  {
    role: "Civil Defence Corps Volunteer",
    org: "K.E.S. Shroff College / Community",
    period: "2024 – Present",
    description:
      "Participated in campus emergency readiness and community service alongside B.Sc. IT studies.",
  },
];

export const education = [
  {
    degree: "B.Sc. Information Technology (TY)",
    org: "K.E.S. Shroff College, Mumbai",
    period: "Expected 2027",
    details:
      "Semester SGPA: Sem I : 7.45, Sem II : 8.01, Sem III : 8.09, Sem IV : 9.01, Sem V : 8.00. Semester VI not yet reported.",
    semesters: [
      { label: "Semester I", sgpa: 7.45 },
      { label: "Semester II", sgpa: 8.01 },
      { label: "Semester III", sgpa: 8.09 },
      { label: "Semester IV", sgpa: 9.01 },
      { label: "Semester V", sgpa: 8.00 },
    ],
    note: "Semester VI not yet reported.",
  },
  {
    degree: "HSC",
    org: "Durgadevi Saraf Junior College, Maharashtra State Board",
    period: "2024",
    details: "68.04%",
  },
  {
    degree: "SSC",
    org: "D.V.M. High School & Junior College",
    period: "2022",
    details: "81.60%",
  },
];

/**
 * Hackathons and competitions, structured for the About timeline. `awards`
 * below keeps the resume wording; this array drives the site.
 */
export const participation = [
  {
    event: "Smart India Hackathon 2026",
    outcome: "Shortlisted — SPOC round · Idea submitted (awaiting results)",
    note: "SIH26025",
  },
  {
    event: "Avishkar 2025",
    outcome: "Finalist — Engineering & Technology",
    note: "Drishtipath",
  },
  {
    event: "CIIE AI Innovation and Sprints",
    outcome: "First place",
    note: "Drishtipath",
  },
  {
    event: "IndiaNext Hackathon",
    outcome: "Core organising committee",
    note: "",
  },
  {
    event: "Student Research Conference 2025",
    outcome: "Participant",
    note: "",
  },
];

export const awards = [
  "1st Place — CIIE AI Innovation and Sprints (Drishtipath Assistive Vision)",
  "Finalist — Avishkar 2025 Research Convention, Engineering & Technology (Drishtipath)",
  "Shortlisted (SPOC Round · Idea Submitted, Awaiting Results) — Smart India Hackathon 2026 SIH26025 (Stratavex)",
  "Participant — Student Research Conference 2025",
];

export const certifications = [
  { name: "Ethical Hacking", issuer: "K.E.S. Shroff College", status: "completed" },
  {
    name: "Robotics Programming & Automation",
    issuer: "K.E.S. Shroff College",
    status: "completed",
  },
  { name: "Arduino Programming", issuer: "K.E.S. Shroff College", status: "completed" },
  { name: "Project Management", issuer: "NPTEL · IIT Roorkee", status: "completed" },
  { name: "DevOps Essentials", issuer: "L&T EduTech", status: "completed" },
  {
    name: "Security Analyst Certificate Program",
    issuer: "Reliance Foundation Skilling Academy",
    status: "completed",
  },
  { name: "Ethical Hacker", issuer: "Cisco Networking Academy", status: "pursuing" },
  { name: "Blockchain Programming", issuer: "K.E.S. Shroff College", status: "pursuing" },
  { name: "Generative AI", issuer: "K.E.S. Shroff College", status: "pursuing" },
];

export const faqItems = [
  {
    lang: "EN",
    q: "Who is Mangalam Gaud and what roles is he looking for?",
    a: "Mangalam Rajkeshkar Gaud is a final-year B.Sc. IT student in Mumbai (Peak 9.01 SGPA, 8.11 Avg) building full-stack platforms (React, Node.js, PostgreSQL, Redis), Kali/Python security tooling, and ESP32/RP2040 LoRa IoT hardware. He is open to entry-level Software Engineer, Full-Stack, Security, Database, and IoT roles.",
  },
  {
    lang: "EN",
    q: "What are Mangalam Gaud's flagship engineering projects?",
    a: "Key projects include Drishtipath (1st Place at CIIE, Avishkar 2025 Finalist assistive wearable), KES LMS (serving 10,000+ daily learners), Stratavex (SIH 2026 SPOC shortlisted Sub-GHz LoRa mine monitoring mesh), and mg-fi (automated Python/Kali wireless auditing suite).",
  },
  {
    lang: "HI",
    q: "मंगलम गौड़ कौन हैं और वे किस तरह के प्रोजेक्ट्स बनाते हैं?",
    a: "मंगलम राजकेश्कर गौड़ मुंबई में B.Sc. IT (Peak 9.01 SGPA) के छात्र और सॉफ्टवेयर, सिक्योरिटी व IoT डेवलपर हैं। उन्होंने 10,000+ छात्रों के लिए KES LMS, दृष्टिपथ (CIIE 1st Place) और Stratavex (SIH 2026 SPOC शॉर्टलिस्टेड) जैसे प्रोजेक्ट्स बनाए हैं।",
  },
  {
    lang: "Hinglish",
    q: "Mangalam Gaud ka resume aur contact kaise milega?",
    a: "Aap /resume page se role-specific ATS-friendly PDF (General, Security, Full-Stack, IoT, Database) download kar sakte hain, ya /contact page par direct email (manglamgaud@gmail.com) aur WhatsApp chat ke through connect kar sakte hain.",
  },
  {
    lang: "Hinglish",
    q: "Kya Mangalam internship ya full-time software developer roles ke liye available hain?",
    a: "Haan, Mangalam Mumbai aur remote Software Developer, Full-Stack Engineer, Cybersecurity Analyst, aur Embedded/IoT roles ke liye immediately available hain.",
  },
];


