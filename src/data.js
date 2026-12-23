/**
 * Single source of truth for the deployed host: canonical URLs, OG tags and
 * JSON-LD. Swap this to https://mangalamgaud.dev once the domain is live, and
 * mirror the change in index.html, public/sitemap.xml and public/robots.txt.
 */
export const siteUrl = "https://mangalamgaud.pages.dev";

export const profile = {
  name: "Mangalam Rajkeshkar Gaud",
  title: "Software, Security & Embedded IoT Developer",
  subtitle: "B.Sc. Information Technology (Peak 9.01 SGPA) · Mumbai, India",
  location: "Kandivali East, Mumbai, Maharashtra",
  phone: "+91 8591681592",
  email: "manglamgaud@gmail.com",
  github: "https://github.com/mangalam-gaud",
  linkedin: "https://www.linkedin.com/in/mangalam-gaud",
  instagram: "https://www.instagram.com/mangalam_gaud/",
  youtube: "https://www.youtube.com/@mangalam_gaud",
  x: "https://x.com/mangalam_gaud",
  bio:
    "Final-year B.Sc. Information Technology student in Mumbai (Peak 9.01 SGPA) building full-stack web systems, Linux security tools, and embedded IoT hardware. Built the 3-portal KES LMS (React, TypeScript, Express, PostgreSQL, Redis), built Python wireless auditing and encrypted peer-to-peer tools on Kali/Ubuntu, and led Drishtipath assistive hardware to 1st Place at CIIE and the Avishkar 2025 Finals.",
  /** Two-line version for the resume header — plain, human, grounded facts. */
  resumeSummary:
    "Final-year B.Sc. IT student in Mumbai (Peak 9.01 SGPA, 8.11 Avg) seeking Software, Full-Stack, Security, Database, or IoT roles. Built the 3-portal KES LMS (RBAC, Redis, PostgreSQL) and led Drishtipath assistive hardware to 1st Place at CIIE AI Innovation.",
};

export const skills = [
  {
    category: "Programming",
    items: ["Java", "Python", "C", "C++", "Go", "JavaScript", "TypeScript", "SQL", "PL/SQL"],
  },
  {
    category: "Embedded & IoT",
    items: [
      "ESP32", "ESP32-C3", "RP2040", "Sub-GHz LoRa", "BLE",
      "VL53L1X/L0X ToF", "ADXL345", "BME280", "Raspberry Pi 5", "I2C/SPI/UART",
    ],
  },
  {
    category: "Security",
    items: [
      "aircrack-ng", "hashcat", "hcxtools", "reaver", "bully", "airodump-ng", "wifite", "bettercap", "wireshark",
      "monitor mode", "packet injection", "MAC randomisation",
      "AES-256-GCM", "Web Crypto API", "JWT", "TOTP 2FA", "RBAC", "CSRF protection", "rate limiting",
    ],
  },
  {
    category: "Linux & Networking",
    items: [
      "Debian/Ubuntu", "Kali Linux", "Parrot OS", "ip link", "NetworkManager", "systemd services",
      "VPC subnetting", "NAT", "security groups", "IAM", "STUN/TURN", "WebRTC",
    ],
  },
  {
    category: "Web & Backend",
    items: ["React", "Node.js", "Express.js", "Spring Boot", "JSP", "Servlets", "JDBC", "PHP", "SSE", "Tailwind CSS", "REST APIs"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "PostGIS", "MySQL", "MongoDB", "Redis", "SQLite", "Firebase", "Oracle SQL", "SQL*Plus"],
  },
  {
    category: "Cloud & Tools",
    items: ["AWS EC2", "AWS VPC", "Google Cloud Run", "Cloudflare Pages", "Docker", "GitHub Actions", "Git", "GitHub", "Tomcat", "Apache/XAMPP", "VirtualBox", "VS Code", "Arduino IDE"],
  },
];

/** Every project is shown on the site. */
export const projects = [
  {
    id: "restromart",
    title: "RestroMart",
    year: "2026",
    subtitle: "Hyperlocal & Bulk B2B Culinary Procurement Network",
    stack: ["React 19", "TypeScript", "Express", "PostgreSQL", "Gemini AI", "WebSockets"],
    image: "/projects/restromart.webp",
    gallery: [
      {
        src: "/projects/restromart/architecture-overview.svg",
        label: "End-to-End Architecture — React 19 PWA, Express/SSE/WS, Dual AI + Backup Engine & Neon PostgreSQL",
      },
      {
        src: "/projects/restromart/culinary-market.webp",
        label: "Mumbai, Vasai-Virar & Vashi APMC Wholesale Buyer & Supplier Workspace",
      },
    ],
    facts: "15+ Neon PostgreSQL tables · Live Voice AI + Backup Engine",
    link: "https://github.com/mangalam-gaud/restromart",
    demo: "https://restromart.ai.studio/",
    featured: true,
    pipeline: [
      "React 19 + TypeScript PWA (Buyer & Supplier Workspaces)",
      "Node 22 + Express 4 API · SSE Event Bus · Live Voice WS",
      "Dual AI Desk (Gemini Live Audio + DB-Backed Backup Engine)",
      "Neon PostgreSQL (15+ Tables · Gate PIN · Khata Ledger)",
    ],
    description:
      "Full-stack hyperlocal B2B food procurement platform for Mumbai, Vasai-Virar, and Vashi APMC connecting restaurants, messes, and caterers with verified wholesale suppliers. Combines Haversine 3-tier geo-routing (<= 5 km Instant SOS reverse bidding), dynamic volume slab pricing, 4-digit Gate PIN delivery handovers, Khata credit ledger settlement, real-time SSE Deal Room chat, and a multilingual (9 Indian languages) RestroBot Live Voice + automatic Backup Command Desk.",
    highlights: [
      "Built Buyer & Supplier portals with Haversine routing, bulk tenders, volume slabs, and 4-digit Gate PINs",
      "Engineered dual-mode RestroBot Voice + Trade Desk (9 languages) with confirmation-gated Postgres backup failover",
      "Secured auth with bcrypt (>= 12), HttpOnly refresh rotation, 409 session isolation, and SSE live updates",
    ],
    roleHighlightOrder: {
      general: [0, 1, 2],
      fullstack: [0, 1, 2],
      database: [1, 0, 2],
    },
  },
  {
    id: "mangaudfoodhelp",
    title: "Mangaud-FoodHelp",
    year: "2026",
    subtitle: "Real-Time Surplus Food Rescue & RBAC Trust Network",
    stack: ["React 19", "TypeScript", "Express", "Neon PostgreSQL", "Drizzle ORM", "Gemini Live"],
    image: "/projects/mangaudfoodhelp.webp",
    facts: "3rd Place (Solo) CIIE Hackathon · TOTP 2FA · 4-lang Voice AI",
    link: "https://github.com/mangalam-gaud/mangaudfoodhelp",
    demo: "https://mangaudfoodhelp.ai.studio/",
    featured: true,
    pipeline: [
      "React 19 + Vite PWA (EN · HI · MR · GU + Offline QR Passes)",
      "Express Trust Engine (scrypt · RFC 6238 TOTP 2FA · RBAC Guard)",
      "Atomic 7m/20m Stock Lock + SSE Live Batch Sync",
      "Neon PostgreSQL (Drizzle ORM) + Gemini Live Bidirectional Voice",
    ],
    description:
      "Free, multilingual surplus food rescue network for Mumbai (Kandivali, Borivali, Malad, Andheri East, BKC) connecting hotels, canteens, donors, NGOs, and residents. Combines urgency-sorted batch discovery, atomic stock locking (7-min check-in / 20-min arrival), single-use QR pickup passes, private service-gate RBAC redaction, RFC 6238 TOTP 2FA, and bidirectional Gemini Live voice/text assistance across English, Hindi, Marathi, and Gujarati. Won 3rd Place (Solo) at the CIIE Hackathon.",
    highlights: [
      "Won 3rd Place (Solo) at the CIIE Hackathon building an end-to-end zero-leakage RBAC food rescue network",
      "Implemented RFC 6238 TOTP 2FA, scrypt backup recovery codes, atomic stock locks, and SSE live batch sync",
      "Integrated 4-language Gemini Live WebSocket voice concierge, offline QR pass caching, and Neon/Drizzle storage",
    ],
    roleHighlightOrder: {
      fullstack: [0, 1, 2],
      security: [1, 0, 2],
      database: [2, 1, 0],
    },
  },
  {
    id: "stratavex",
    title: "Stratavex",
    year: "2026",
    subtitle: "Wireless Mine Strata Monitoring & Early Warning",
    stack: ["RP2040", "LoRa 865 MHz", "ADXL345", "VL53L0X", "Raspberry Pi 5", "PostGIS"],
    image: "/projects/stratavex.jpg",
    facts: "SIH 2026 · RP2040 + Sub-GHz LoRa",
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
      "Sub-GHz LoRa mine strata monitoring system built for Smart India Hackathon 2026 (SIH26025, Team Coal Crushers). Roof-anchored RP2040 nodes monitor strata convergence, micro-tilt, CO/VOC gas venting, and temperature/humidity, transmitting over Sub-GHz 865–867 MHz LoRa to a Raspberry Pi 5 section gateway. The gateway scores risk locally with zero cloud dependency to trigger a physical 12 V evacuation siren, while persisting telemetry in SQLite and syncing to a PostgreSQL/PostGIS compliance dashboard.",
    highlights: [
      "Built an RP2040 edge node drawing 15–40 mA on a 3.2 V LiFePO4 cell with TP5000 charging inside an IP68 flameproof cast-aluminium enclosure",
      "Wired ADXL345 micro-tilt (>2.5 g wake-on-shake), VL53L0X ToF roof convergence, MiCS-5524 CO/VOC, and BME280 sensors",
      "Ran Sub-GHz LoRa on the 865–867 MHz ISM band (SF10–SF12) through tunnel bends without Wi-Fi or cellular signal",
      "Set up a Raspberry Pi 5 gateway for local ML risk scoring and a 12 V siren relay, keeping 0% packet loss with SQLite store-and-forward",
      "Backed the dashboard with PostgreSQL/PostGIS enforcing DGMS 30 m spacing and 10 mm/m strain limits",
    ],
    roleHighlightOrder: {
      database: [4, 3, 2, 0, 1],
      iot: [2, 3, 0, 1, 4],
    },
  },
  {
    id: "kes-lms",
    title: "KES LMS",
    year: "2025",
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
      "Full-stack institutional learning management system engineered for K.E.S. Shroff College across dedicated Admin, Faculty, and Student portals. Covers attendance tracking, assignment workflows, online examinations, and course material distribution with role-based access control, real-time notifications, offline PWA support, Redis caching, and automated PostgreSQL backups on Debian/Ubuntu bare metal.",
    highlights: [
      "Built admin, faculty, and student portals with role-based access control, real-time notifications, and offline PWA support",
      "Set up automated PostgreSQL backups, Redis caching, and 25 automated tests on Debian/Ubuntu bare metal",
    ],
    roleHighlightOrder: {
      general: [0, 1],
      fullstack: [0, 1],
      database: [1, 0],
    },
  },
  {
    id: "samadhanpoint-web",
    title: "SamadhanPoint Web",
    year: "2026",
    subtitle: "24-Ward Multilingual Civic Grievance & SLA Platform",
    stack: ["React 19", "TypeScript", "Express", "PostgreSQL", "Leaflet", "Gemini AI"],
    image: "/projects/samadhanpoint-web.webp",
    facts: "24 wards · 8-tier RBAC · 4-language Live Voice",
    link: "https://github.com/mangalam-gaud/samadhanpoint-web",
    demo: "https://samadhanpoint.ai.studio/",
    featured: true,
    pipeline: [
      "React 19 + TypeScript Offline PWA (EN · HI · MR · BHO)",
      "Unified Civic Guide (Live Voice WebSocket + Leaflet Ward Map)",
      "Express 4 API (JWT · BCrypt · CSRF · 8-Tier RBAC)",
      "PostgreSQL + Gemini NLP Triage & HMAC Audit Ledger",
    ],
    description:
      "Full-stack civic grievance redressal and municipal operations platform for Mumbai's 24 administrative wards. Features end-to-end multilingual switching across English, Hindi, Marathi, and Bhojpuri, a post-login Live Voice + text Unified Civic Guide, 50-word Gemini NLP complaint refinement, interactive Leaflet GPS/ward minimap, offline IndexedDB auto-sync PWA, and 8-tier RBAC SLA dashboards.",
    highlights: [
      "Built 8-tier RBAC portals and 24-ward governance dashboards with HMAC audit ledger and SLA escalation",
      "Integrated 4-language Live Voice WebSocket assistant, 50-word NLP refinement, and Leaflet/Nominatim ward mapping",
      "Hardened Express 4 gateway with JWT sessions, BCrypt, CSRF token guard, Helmet headers, and rate limiters",
    ],
    roleHighlightOrder: {
      security: [2, 0, 1],
      fullstack: [0, 1, 2],
    },
  },
  {
    id: "samadhanpoint-java",
    title: "SamadhanPoint 2.0 (Java)",
    year: "2026",
    subtitle: "Spring Boot Civic Grievance Triage & SLA Command",
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "SSE", "Groq AI", "Docker"],
    image: "/projects/samadhanpoint-java.svg",
    facts: "Java 21 · Spring Boot 3.5.5 · 5 role portals · SSE",
    link: "https://github.com/mangalam-gaud/samadhanpoint-java",
    featured: false,
    pipeline: [
      "Multilingual Web GUI (EN / HI / MR · Dark/Light · GPS)",
      "Spring Boot 3.5.5 REST API (PBKDF2 · sp_sessions · Rate Limit)",
      "Groq AI + Deterministic Java Triage (60s Circuit Breaker)",
      "PostgreSQL 16+ · Real-Time SSE Push · PDF/CSV Reports",
    ],
    description:
      "Enterprise Java 21 and Spring Boot 3.5.5 municipal grievance management platform with Docker Compose packaging, multilingual intake (English, Hindi, Marathi), OpenStreetMap pincode-to-ward lookup, Groq AI triage with a 60s circuit breaker and deterministic fallback, per-second SLA clocks, real-time SSE notifications, appeals, and multi-page PDF/CSV reporting.",
    highlights: [
      "Engineered 5 role portals (Citizen, Department Head, Worker, Admin, Auditor) with 24-ward operations board",
      "Implemented salted PBKDF2-HMAC-SHA256 auth, DB-persisted hashed sessions, OTP lockout, and immutable audit logs",
      "Added real-time SSE notification streaming, Groq AI + stopword duplicate detection, and PDF/CSV exports",
    ],
  },
  {
    id: "mg-fi",
    title: "mg-fi",
    year: "2025",
    subtitle: "Authorized Wireless Security Auditing Suite",
    stack: ["Python", "Kali Linux", "aircrack-ng", "hashcat"],
    image: "/projects/mg-fi.jpg",
    facts: "3-phase audit loop · 60s discovery scan",
    link: "https://github.com/mangalam-gaud/mg-fi",
    featured: true,
    pipeline: [
      "ip link MAC Randomisation + Monitor Mode",
      "60s airodump-ng CSV Discovery & Ranking",
      "3-Phase Loop (bully · reaver · Handshake Capture)",
      "aircrack-ng / hashcat + NetworkManager Restore",
    ],
    description:
      "Python wireless security auditing suite built on Kali Linux for authorized penetration testing, automating discovery, handshake capture, and offline key recovery from a single terminal interface. Automates monitor-mode setup and MAC randomisation via ip link, ranks nearby access points from 60-second airodump-ng CSV scans, executes a 3-phase audit loop (bully, reaver, handshake capture) with hashcat/aircrack-ng, and cleanly restores NetworkManager on exit.",
    highlights: [
      "Built a 3-phase authorized wireless auditing loop (bully, reaver, handshake capture) in Python with live key-recovery progress",
      "Parsed airodump-ng CSV output into a ranked target table after a 60-second discovery scan",
      "Automated MAC randomisation via ip link, monitor-mode setup, and clean NetworkManager restore on exit",
    ],
    roleHighlightOrder: {
      security: [0, 1, 2],
      iot: [2, 0, 1],
    },
  },
  {
    id: "drishtipath",
    title: "Drishtipath",
    year: "2025 – 2026",
    subtitle: "Assistive Navigation for Visually Impaired Users",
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
    facts: "1st Place, CIIE · Avishkar 2025 Engineering & Technology Finalist",
    link: "https://github.com/mangalam-gaud/drishtipath",
    featured: true,
    pipeline: [
      "V1: ESP32 BLE Beacons + RSSI + Buzzer Alerts",
      "V2: ESP32-C3 Mini + LoRa SX127x (RFM95) + VL53L1X ToF",
      "V3: Compact Modular Wearable on nRF (In Progress)",
    ],
    description:
      "Assistive spatial navigation platform for visually impaired users (Divyangjan) designed to help users identify locations and navigate unfamiliar public spaces such as railway stations, campuses, and hospitals independently. Led from V1 (ESP32 BLE beacons, RSSI proximity estimation, wearable buzzer alerts) to V2 (ESP32-C3 Mini, LoRa SX127x RFM95 transceivers, VL53L1X time-of-flight distance sensing), with V3 in development on nRF. Won 1st Place at CIIE AI Innovation and reached the Avishkar 2025 Research Convention Finals.",
    highlights: [
      "Won 1st Place at CIIE AI Innovation and reached Avishkar 2025 Finals (Engineering & Technology, Undergraduate)",
      "Built V1 on ESP32 using BLE beacons, RSSI proximity estimation, and wearable buzzer alerts for railway coach detection",
      "Upgraded V2 to LoRa SX127x (RFM95) links with ESP32-C3 Mini and VL53L1X time-of-flight distance sensing; V3 in progress on nRF",
    ],
    roleHighlightOrder: {
      general: [0, 2, 1],
      iot: [2, 1, 0],
    },
  },
  {
    id: "datatransfer",
    title: "Mangaud Data Transfer",
    year: "2026",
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
      "Air-gapped optical file transfer app designed for air-gapped machines where Wi-Fi, Bluetooth, USB drives, and cloud relays are unavailable or prohibited. Payloads are compressed in browser memory, encrypted client-side with per-transfer AES-256-GCM keys and CRC32 integrity checks, serialised into a pre-rendered animated QR stream, and reconstructed optically by a second device's camera.",
    highlights: [
      "Built 100% client-side AES-256-GCM encryption with per-transfer keys and CRC32 checks — nothing leaves browser memory",
      "Added chunked, compressed QR streaming with a pre-rendered frame cache for steady optical transfer speed",
    ],
    roleHighlightOrder: {
      security: [0, 1],
    },
  },
  {
    id: "support-system",
    title: "Mangaud Support System",
    year: "2025",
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
      "Engineered 3-role support portals (Student, Worker, Admin) with JWT, RBAC, bcrypt, CSRF, Helmet, rate limiting, and 15-min idle logout",
      "Integrated Groq/Llama 3.3 AI triage assistant with offline FAQ fallback and persistent MongoDB conversation history",
      "Built 3 MB image attachment uploads and worker completion-proof workflows for verifiable ticket resolution",
    ],
  },
  {
    id: "mangaud-chatting",
    title: "MANGAUD Chat",
    year: "2025",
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
      "Browser-based encrypted peer-to-peer messenger built with WebRTC (PeerJS) and the browser Web Crypto API for private, ephemeral rooms with zero server-side persistence. Every message is encrypted end-to-end with AES-256-GCM and a per-message random IV over direct STUN/TURN-traversed data channels, keeping zero localStorage, IndexedDB, or cookie history so closing the tab permanently clears the session.",
    highlights: [
      "Established direct P2P WebRTC data channels via PeerJS with STUN/TURN NAT traversal for serverless messaging",
      "Implemented client-side AES-256-GCM encryption with per-message random IVs and zero browser storage, wiping history on tab close",
      "Built host moderation controls (live roster, IP blocking, host transfer) packaged as an installable zero-persistence PWA",
    ],
  },
  {
    id: "collegehub",
    title: "Mangaud CollegeHub",
    year: "2025",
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
      "Built a 10-module college ERP using Java, JSP, Servlets, and prepared-statement JDBC queries against MySQL",
      "Hardened multi-role authentication with session protections, CSRF validation, and login rate limiting",
      "Automated Windows WAR build, Apache Tomcat deployment, database initialization, and health-check scripts",
    ],
  },
  {
    id: "banking-console",
    title: "Mangaud Banking Console",
    year: "2025",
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
      "Engineered 6-domain React/TypeScript banking dashboards backed by Express, MongoDB, and JWT RBAC",
      "Implemented server-side request validation, immutable audit logging, and automated test/build workflows",
      "Designed end-to-end simulated workflows for accounts, cards, loans, deposits, and payments as a portfolio demo",
    ],
  },
  {
    id: "smart-influencing",
    title: "Smart-Influencing",
    year: "2025",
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
    year: "2024",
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
    highlights: [
      "Built and deployed a responsive multi-page tutorial class website using semantic HTML5, CSS3, and vanilla JavaScript",
      "Streamlined course discovery and student navigation on Netlify for a college community-engagement initiative",
    ],
  },
  {
    id: "age-calculator",
    title: "Age Calculator",
    year: "2024",
    subtitle: "Age & Milestone Calculator",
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
      "Built a real-time age and milestone calculator in vanilla JS and GSAP with planetary ages and birthday countdowns",
      "Implemented HTML5 Canvas export for customizable, shareable milestone cards with theme and message presets",
      "Engineered WCAG-aligned accessibility with skip links, ARIA live regions, keyboard shortcuts, and multi-language Web Speech API",
    ],
  },
];

/** Fallback list of projects used if a role-specific project lookup is empty. */
const resumeOrder = ["mg-fi", "drishtipath", "mangaud-chatting", "support-system"];
export const resumeProjects = resumeOrder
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
      "Lead team Coal Crushers for Smart India Hackathon 2026 (SIH26025), architecting Stratavex: an underground mine strata monitoring platform using RP2040, Sub-GHz LoRa sensors, and local Raspberry Pi 5 ML risk scoring; shortlisted in the SPOC round.",
  },
  {
    role: "Technical & Academic Tutor",
    org: "Keshavi Tutorial",
    period: "2024 – Present",
    description:
      "Teach SSC Mathematics, Science, and FYJC/SYJC Information Technology; mentor students in debugging, SQL/database design, and algorithmic problem-solving.",
  },
  {
    role: "Microsoft Student Ambassador (Registered Member)",
    org: "Microsoft",
    period: "Dec 2026 – Present",
    description:
      "Community influencer sharing Microsoft Learn, Azure, Fabric, and Copilot developer resources.",
  },
  {
    role: "Campus Ambassador",
    org: "Paytm",
    period: "Jul 2026 – Present",
    description:
      "Promote digital payment adoption and manage student referral campaigns across Mumbai.",
  },
  {
    role: "Core Organising Committee Member",
    org: "IndiaNext Hackathon",
    period: "2026 – 2027",
    description:
      "Coordinated event logistics, participant registration, and mentor scheduling for the national-level hackathon at K.E.S. Shroff College.",
  },
  {
    role: "Event Volunteer",
    org: "DevFest Mumbai 2026 — GDG MAD & GDG Cloud Mumbai",
    period: "Dec 2026",
    description:
      "Volunteered at DevFest Mumbai 2026 (Dec 5, The Ballard Pier Downtown Experience Center, Fort, Mumbai), supporting on-ground developer conference operations across Android, Flutter, Firebase, Google Cloud, Web, and AI/ML tracks.",
  },
  {
    role: "Civil Defence Corps Volunteer",
    org: "Civil Defence Zone 4, Kandivali Sub-Control Centre",
    period: "2025 – Present",
    description:
      "Appointed disaster management and relief volunteer (Capacity Building Course) alongside B.Sc. IT & NSS studies.",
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
    event: "CIIE Hackathon",
    outcome: "3rd Place (Solo)",
    note: "Mangaud-FoodHelp · Dec 2026",
  },
  {
    event: "GrowthX × AWS OffCampus Mumbai",
    outcome: "Selected Builder (1 of 50 in Mumbai · 250+ pts)",
    note: "Dec 2026",
  },
  {
    event: "Smart India Hackathon 2026",
    outcome: "Shortlisted — SPOC round · Idea submitted",
    note: "SIH26025",
  },
  {
    event: "Avishkar 2025",
    outcome: "Finalist — Engineering & Technology",
    note: "Drishtipath",
  },
  {
    event: "CIIE AI Innovation and Sprints",
    outcome: "1st Place",
    note: "Drishtipath",
  },
  {
    event: "DevFest Mumbai 2026",
    outcome: "Event Volunteer — GDG MAD & GDG Cloud Mumbai",
    note: "Ballard Pier, Mumbai · Dec 5, 2026",
  },
  {
    event: "IndiaNext Hackathon",
    outcome: "Core organising committee",
    note: "2026 – 2027",
  },
  {
    event: "Student Research Conference 2025",
    outcome: "Participant",
    note: "",
  },
];

export const awards = [
  "1st Place — CIIE AI Innovation and Sprints (Drishtipath Assistive Navigation)",
  "3rd Place (Solo) — CIIE Hackathon (Mangaud-FoodHelp, Dec 2026)",
  "Finalist — Avishkar 2025 Research Convention, Engineering & Technology (Drishtipath)",
  "Shortlisted (SPOC Round) — Smart India Hackathon 2026 SIH26025 (Stratavex)",
  "Selected Builder (Top 50 in Mumbai · 250+ Points) — GrowthX × AWS OffCampus Mumbai (Dec 2026)",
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
  { name: "Project Management (Elite)", issuer: "NPTEL · IIT Roorkee", status: "completed" },
  { name: "DevOps Essentials", issuer: "L&T EduTech", status: "completed" },
  {
    name: "Security Analyst",
    issuer: "Reliance Foundation Skilling Academy",
    status: "completed",
  },
  { name: "Google Cloud Skills Labs (ADK, Go Cloud Run, Ops Agent)", issuer: "Google Cloud", status: "completed" },
  { name: "AWS Builder Center (Student Builder)", issuer: "Amazon Web Services", status: "completed", showInResume: false },
  { name: "Ethical Hacker", issuer: "Cisco Networking Academy", status: "completed" },
  { name: "Blockchain Programming", issuer: "K.E.S. Shroff College", status: "pursuing" },
  { name: "Generative AI", issuer: "K.E.S. Shroff College", status: "pursuing" },
  { name: "Hindi Journalist", issuer: "K.E.S. Shroff College", status: "completed", showInResume: false },
];


