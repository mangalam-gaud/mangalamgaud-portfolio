# Mangalam Rajkeshkar Gaud

**Systems & Security Engineer** · B.Sc. Information Technology (Peak 9.01 SGPA · Expected 2027) · Mumbai, India

[Portfolio (`mangalamgaud.pages.dev`)](https://mangalamgaud.pages.dev) · [Résumé](https://mangalamgaud.pages.dev/resume) · [GitHub](https://github.com/mangalam-gaud) · [LinkedIn](https://www.linkedin.com/in/mangalam-gaud) · [manglamgaud@gmail.com](mailto:manglamgaud@gmail.com)

---

Final-year B.Sc. Information Technology student at K.E.S. Shroff College, Mumbai (Peak `9.01` SGPA, `8.11 / 10` cumulative average across Semesters I–V), seeking entry-level opportunities across **Software Engineering, Cybersecurity, Full-Stack Development, Databases, and Embedded IoT**.

I build full-stack web platforms, Linux/Python wireless security tooling, and embedded IoT hardware prototypes focused on deterministic behavior, clean architecture, and verifiable engineering outcomes.

---

## Selected Engineering Work

| System | Focus | Key Engineering & Recognition | Links |
| :--- | :--- | :--- | :--- |
| **RestroMart** | Full-Stack · PostgreSQL · Voice AI · WS | Hyperlocal B2B culinary procurement network for Mumbai/MMR with Haversine SOS reverse bidding, 4-digit Gate PINs, Khata credit ledger, SSE Deal Room, and a 9-language Gemini Live Voice + Backup Engine. | [Live Demo](https://ais-pre-rh46l7p4vdjabs5zrd35xp-774161828322.asia-southeast1.run.app) · [GitHub](https://github.com/mangalam-gaud/restromart) · [Case Study](https://mangalamgaud.pages.dev/projects/restromart) |
| **Drishtipath** | Embedded IoT · Assistive Hardware | Wearable spatial navigation for visually impaired users (Divyangjan). Progressed from V1 (ESP32 BLE + ultrasonic) to V2 (3D-printed LoRa `SX127x` + `VL53L1X` ToF guidance). **1st Place at CIIE AI Innovation** & **Avishkar 2025 Finalist**. | [Case Study & Video](https://mangalamgaud.pages.dev/projects/drishtipath) · [GitHub](https://github.com/mangalam-gaud/drishtipath) |
| **Stratavex** | Sub-GHz LoRa Mesh · PostGIS · Edge ML | Underground mine strata monitoring & early-warning platform (`SIH26025` Team Lead). Uses `RP2040` edge nodes on the `865–867 MHz` ISM band, Raspberry Pi 5 local ML risk scoring, 12V siren relay, and SQLite store-and-forward. | [Live Demo](https://coal-crushers.vercel.app/) · [Video](https://youtu.be/h-IpWhzkaA0) · [Dossier](https://mangalamgaud.pages.dev/projects/stratavex) |
| **KES LMS** | Full-Stack · PostgreSQL · Redis | Three-portal institutional learning management platform (admin, faculty, student) with RBAC, automated backups, and offline PWA support. | [Architecture](https://mangalamgaud.pages.dev/projects/kes-lms) |
| **mg-fi** | Python · Kali Linux · Wireless Security | Automated 3-phase 802.11 wireless auditing suite (`bully`, `reaver`, handshake capture, `airodump-ng` target ranking, `ip link` MAC randomization, and clean NetworkManager restoration). | [GitHub](https://github.com/mangalam-gaud/mg-fi) · [Dossier](https://mangalamgaud.pages.dev/projects/mg-fi) |
| **Mangaud Data Transfer** | React · Web Crypto (`AES-256-GCM`) | Client-side air-gapped optical file transfer using chunked, compressed QR streams, per-transfer `AES-256-GCM` encryption, and `CRC32` integrity checks. | [Live Demo](https://mangaud-datatransfer.vercel.app/) · [GitHub](https://github.com/mangalam-gaud/mangaud-datatransfer) · [Dossier](https://mangalamgaud.pages.dev/projects/datatransfer) |
| **MANGAUD Chat** | WebRTC · PeerJS · E2EE | Zero-persistence peer-to-peer encrypted messenger over direct WebRTC data channels with per-message random IVs and zero local storage. | [Dossier](https://mangalamgaud.pages.dev/projects/mangaud-chatting) |

All 13 engineered systems are documented at [mangalamgaud.pages.dev/projects](https://mangalamgaud.pages.dev/projects).

---

## Technical Stack

| Domain | Technologies & Tools |
| :--- | :--- |
| **Languages** | Python, Java, C, C++, JavaScript, SQL, PL/SQL |
| **Web & Backend** | React 19, Node.js, Express.js, JSP, Servlets, JDBC, PHP, REST APIs, Tailwind CSS |
| **Databases** | PostgreSQL, PostGIS, Redis, MySQL, MongoDB, Oracle SQL, SQLite |
| **Security & Linux** | Debian/Ubuntu, Kali Linux, `aircrack-ng`, `hashcat`, `hcxtools`, `AES-256-GCM`, Web Crypto API, JWT, RBAC, CSRF |
| **Embedded & Cloud** | ESP32, RP2040, Sub-GHz LoRa (`SX1276`), BLE, Arduino, AWS (EC2, VPC, IAM), Git, Three.js |

---

## Education & Recognition

- **B.Sc. Information Technology** — K.E.S. Shroff College, Mumbai *(Expected 2027)*
  - **Semester SGPA:** Sem I: `7.45` · Sem II: `8.01` · Sem III: `8.09` · Sem IV: `9.01` *(Peak)* · Sem V: `8.00` · **Cumulative Average:** `8.11 / 10`
- **Competitions & Research:**
  - **1st Place** — CIIE AI Innovation and Sprints *(Drishtipath)*
  - **Finalist** — Avishkar 2025 Research Convention, Engineering & Technology *(Drishtipath)*
  - **Shortlisted (SPOC Round)** — Smart India Hackathon `SIH26025` *(Team Lead, Coal Crushers)*
  - **Core Organizing Committee Member** — IndiaNext Hackathon *(2025)*
  - **Participant** — Student Research Conference *(2025)*
- **Technical Certifications (9):**
  - *Completed:* Ethical Hacking, Robotics Programming & Automation, Arduino Programming *(K.E.S. Shroff College)* · Project Management *(NPTEL · IIT Roorkee)* · DevOps Essentials *(L&T EduTech)* · Security Analyst Certificate Program *(Reliance Foundation Skilling Academy)*
  - *Pursuing:* Ethical Hacker *(Cisco Networking Academy)* · Blockchain Programming, Generative AI *(K.E.S. Shroff College)*

---

## Portfolio Repository Setup

This repository powers [mangalamgaud.pages.dev](https://mangalamgaud.pages.dev) (deployed on Cloudflare Pages) — built with **Pure React 19 + JavaScript**, **Three.js (`@react-three/fiber`)**, **Tailwind CSS v4**, **jsPDF** (5-role 1-page ATS PDF résumé generator), and **Vite 8**.

```bash
npm install
npm run dev      # Start local dev server (http://localhost:5173)
npm run lint     # Run ESLint with --max-warnings 0
npm run build    # Production bundle + 20-route SEO meta prerender
npm run preview  # Serve production build locally
```
