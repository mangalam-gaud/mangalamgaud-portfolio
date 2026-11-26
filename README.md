# Mangalam Rajkeshkar Gaud

**Systems, Security & Full-Stack Engineer** · B.Sc. Information Technology (Expected 2027) · Mumbai, India

[Portfolio (`mangalam-gaud.vercel.app`)](https://mangalam-gaud.vercel.app) · [Résumé](https://mangalam-gaud.vercel.app/resume) · [GitHub](https://github.com/mangalam-gaud) · [LinkedIn](https://www.linkedin.com/in/mangalam-gaud-86a7ba31a) · [manglamgaud@gmail.com](mailto:manglamgaud@gmail.com)

---

I am an open-source developer and final-year B.Sc. Information Technology student at K.E.S. Shroff College, Mumbai, seeking entry-level opportunities across **Software Engineering, Cybersecurity, Full-Stack Development, Databases, and Embedded IoT**.

I build production web infrastructure, offensive wireless security tooling on Linux, and low-power embedded hardware prototypes—focusing on deterministic performance, clean architecture, and verifiable real-world impact.

---

## Selected Engineering Work

| System | Focus | Key Engineering & Impact | Links |
| :--- | :--- | :--- | :--- |
| **Drishtipath** | Embedded IoT · Assistive Hardware | Wearable spatial navigation for visually impaired users (Divyangjan). Progressed from V1 (ESP32 BLE + ultrasonic) to V2 (3D-printed LoRa `SX127x` + `VL53L1X` ToF, `<15ms` guidance). **1st Place at CIIE AI Innovation** & **Avishkar 2025 Finalist**. | [Case Study & Video](https://mangalam-gaud.vercel.app/projects/drishtipath) · [GitHub](https://github.com/mangalam-gaud/drishtipath) |
| **Stratavex** | Sub-GHz LoRa Mesh · PostGIS · Edge ML | Underground mine strata monitoring & early-warning platform (`SIH26025` Team Lead). Uses `RP2040` edge nodes on the `865–867 MHz` ISM band, Raspberry Pi 5 local ML risk scoring, 12V siren relay, and SQLite store-and-forward (`0%` packet loss). | [Live Demo](https://coal-crushers.vercel.app/) · [Video](https://youtu.be/h-IpWhzkaA0) · [Dossier](https://mangalam-gaud.vercel.app/projects/stratavex) |
| **KES LMS** | Full-Stack · PostgreSQL · Redis | Institutional learning management platform serving **10,000+ daily active learners** across admin, faculty, and student portals with RBAC, automated backups, offline PWA support, and 25 automated tests. | [Architecture](https://mangalam-gaud.vercel.app/projects/kes-lms) |
| **mg-fi** | Python · Kali Linux · Wireless Security | Automated 3-phase 802.11 wireless auditing suite (`bully`, `reaver`, handshake capture, `airodump-ng` target ranking, `ip link` MAC randomisation, and clean NetworkManager restoration). | [GitHub](https://github.com/mangalam-gaud/mg-fi) · [Dossier](https://mangalam-gaud.vercel.app/projects/mg-fi) |
| **Mangaud Data Transfer** | React · Web Crypto (`AES-256-GCM`) | 100% client-side air-gapped optical file transfer using chunked, compressed QR streams, per-transfer `AES-256-GCM` encryption, and `CRC32` integrity checks. | [GitHub](https://github.com/mangalam-gaud/mangaud-datatransfer) · [Dossier](https://mangalam-gaud.vercel.app/projects/datatransfer) |
| **MANGAUD Chat** | WebRTC · PeerJS · E2EE | Zero-persistence peer-to-peer encrypted messenger over direct WebRTC data channels with per-message random IVs and zero local storage. | [Dossier](https://mangalam-gaud.vercel.app/projects/mangaud-chatting) |

All 13 engineered systems are documented at [mangalam-gaud.vercel.app/projects](https://mangalam-gaud.vercel.app/projects).

---

## Technical Stack

| Domain | Technologies & Tools |
| :--- | :--- |
| **Languages** | Python, Java, C, C++, JavaScript, TypeScript, SQL, PL/SQL |
| **Web & Backend** | React 19, Node.js, Express.js, JSP, Servlets, JDBC, PHP, REST APIs, Tailwind CSS |
| **Databases** | PostgreSQL, PostGIS, Redis, MySQL, MongoDB, Oracle SQL, SQLite |
| **Security & Linux** | Debian/Ubuntu, Kali Linux, `aircrack-ng`, `hashcat`, `hcxtools`, `AES-256-GCM`, Web Crypto API, JWT, RBAC, CSRF |
| **Embedded & Cloud** | ESP32, RP2040, Sub-GHz LoRa (`SX1276`), BLE, Arduino, AWS (EC2, VPC, IAM), Git, Three.js |

---

## Education & Recognition

- **B.Sc. Information Technology** — K.E.S. Shroff College, Mumbai *(Expected 2027)*
  - **Semester SGPA:** Sem I: `7.45` · Sem II: `8.01` · Sem III: `8.09` · Sem IV: `9.01` *(Rank 1)* · Sem V: `8.00`
- **Competitions & Research:**
  - **1st Place** — CIIE AI Innovation and Sprints *(Drishtipath)*
  - **Finalist** — Avishkar 2025 Research Convention, Engineering & Technology *(Drishtipath)*
  - **Shortlisted (SPOC Round)** — Smart India Hackathon `SIH26025` *(Team Lead, Coal Crushers)*
  - **Core Organising Committee Member** — IndiaNext Hackathon *(2025)*
  - **Participant** — Student Research Conference *(2025)*
- **Certifications:**
  - *Completed:* Ethical Hacking, Robotics Programming & Automation, Arduino Programming *(K.E.S. Shroff College)* · Project Management *(NPTEL · IIT Roorkee)* · DevOps Essentials *(L&T EduTech)* · Security Analyst Certificate Program *(Reliance Foundation)*
  - *Pursuing:* Ethical Hacker *(Cisco Networking Academy)* · Blockchain Programming · Generative AI *(K.E.S. Shroff College)*

---

## Portfolio Repository Setup

This repository powers [mangalam-gaud.vercel.app](https://mangalam-gaud.vercel.app) — built with **Pure React 19 + JavaScript**, **Three.js (`@react-three/fiber`)**, **Tailwind CSS v4**, **jsPDF** (PDF résumé generator), and **Vite 8**.

```bash
npm install
npm run dev      # Start local dev server (http://localhost:5173)
npm run lint     # Run ESLint with --max-warnings 0
npm run build    # Production bundle + 21-route meta prerender
npm run preview  # Serve production build locally
```
