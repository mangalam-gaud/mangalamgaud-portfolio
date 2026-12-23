import { profile, projects, skills, education, awards } from "@/data.js";
import { setUiMode } from "@/lib/uiMode.js";
import { trackResumeDownload } from "@/lib/analytics.js";

export const CLI_COMMAND_NAMES = [
  "help",
  "-h",
  "-help",
  "--help",
  "man",
  "-man",
  "neofetch",
  "nmap",
  "uname",
  "pwd",
  "whoami",
  "ls",
  "cat",
  "sgpa",
  "awards",
  "skills",
  "contact",
  "resume",
  "ui",
  "clear",
  "exit",
];

const MAN_PAGES = {
  neofetch: {
    synopsis: "neofetch",
    desc: "Render full system profile banner, stack summary, SGPA telemetry, and active hardware metrics.",
  },
  whoami: {
    synopsis: "whoami",
    desc: "Display verified engineer identity, academic standing, and technical focus.",
  },
  ls: {
    synopsis: "ls [projects | iot | security | software]",
    desc: "List shipped engineering repositories with stack tags and project IDs for `cat`.",
  },
  cat: {
    synopsis: "cat <project-id>",
    desc: "Inspect system architecture pipeline, milestones, stack, and live links (e.g. `cat restromart`).",
  },
  sgpa: {
    synopsis: "sgpa",
    desc: "Print verified K.E.S. Shroff College B.Sc. IT Semesters I–V SGPAs with ASCII bar meters.",
  },
  awards: {
    synopsis: "awards",
    desc: "List competition honors including CIIE 1st & 3rd (Solo) Place, Avishkar 2025, and SIH 2026.",
  },
  skills: {
    synopsis: "skills [category]",
    desc: "Print verified programming, security, Linux/networking, web, database, and cloud tools.",
  },
  resume: {
    synopsis: "resume [--pdf] [general|security|fullstack|iot|database] [--photo|--no-photo]",
    desc: "Open printable web résumé or compile an ATS-ready 1-page PDF for a target track.",
  },
  contact: {
    synopsis: "contact",
    desc: "Display direct WhatsApp, email, GitHub, and LinkedIn endpoints.",
  },
  ui: {
    synopsis: "ui <arcade | lab | cli>",
    desc: "Switch active portfolio UI mode between Arcade, Hardware Lab, and Linux CLI.",
  },
};

function findProject(query) {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  return (
    projects.find((p) => p.id.toLowerCase() === q) ||
    projects.find((p) => p.title.toLowerCase().includes(q) || p.id.toLowerCase().includes(q))
  );
}

function asciiBar(val, max = 10, width = 16) {
  const filled = Math.round((val / max) * width);
  return `[${"█".repeat(filled)}${"░".repeat(Math.max(0, width - filled))}]`;
}

export async function executeCliCommand(rawInput) {
  const trimmed = rawInput.trim();
  if (!trimmed) return { lines: [] };

  const parts = trimmed.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const args = parts.slice(1);
  const argStr = args.join(" ");

  if (cmd === "clear" || cmd === "cls") {
    return { action: "clear", lines: [] };
  }

  if (cmd === "exit" || cmd === "quit") {
    setUiMode("arcade");
    return {
      action: "switch_ui",
      mode: "arcade",
      lines: [{ type: "success", text: "Session detached -> Switching to Arcade UI." }],
    };
  }

  if (cmd === "help" || cmd === "-h" || cmd === "-help" || cmd === "--help" || cmd === "?") {
    return {
      lines: [
        { type: "heading", text: "┌─ MANGALAM TUI COMMAND REFERENCE ───────────────────────────────────────┐" },
        { type: "info", text: "│ neofetch            Render system banner & key metrics                 │" },
        { type: "info", text: "│ whoami              Engineer bio, college & role availability          │" },
        { type: "info", text: `│ ls [iot|security]   List all ${String(projects.length).padStart(2)} shipped repositories                   │` },
        { type: "info", text: "│ cat <project-id>    Inspect architecture, pipeline & live demo links   │" },
        { type: "info", text: "│ sgpa                B.Sc. IT Sem I–V progress meters (Peak 9.01)       │" },
        { type: "info", text: "│ awards              CIIE 1st & 3rd (Solo), Avishkar & SIH 2026 │" },
        { type: "info", text: "│ skills [category]   Technical stack across 6 domains                   │" },
        { type: "info", text: "│ resume [--pdf]      Compile 1-page ATS PDF or open /resume             │" },
        { type: "info", text: "│ contact             WhatsApp, Mail, GitHub & LinkedIn endpoints        │" },
        { type: "info", text: "│ man <cmd> | -man    Open UNIX manual entry for any command             │" },
        { type: "info", text: "│ ui <arcade|lab>     Switch interface (or click top-right pill)         │" },
        { type: "heading", text: "└────────────────────────────────────────────────────────────────────────┘" },
      ],
    };
  }

  if (cmd === "man" || cmd === "-man") {
    const target = (args[0] || "").toLowerCase();
    if (!target) {
      return {
        lines: [
          { type: "heading", text: "MAN(1) — Available Manual Pages" },
          {
            type: "info",
            text: `Topics: ${Object.keys(MAN_PAGES).join(", ")}. Run \`man <topic>\` (e.g. \`man cat\`).`,
          },
        ],
      };
    }
    const entry = MAN_PAGES[target];
    if (!entry) {
      return {
        lines: [{ type: "error", text: `No manual entry for '${target}'. Run 'man' or '--help'.` }],
      };
    }
    return {
      lines: [
        { type: "heading", text: `MAN(1)                     ${target.toUpperCase()}                     MAN(1)` },
        { type: "accent", text: `NAME\n    ${target} — portfolio inspection utility` },
        { type: "info", text: `SYNOPSIS\n    ${entry.synopsis}` },
        { type: "info", text: `DESCRIPTION\n    ${entry.desc}` },
      ],
    };
  }

  if (cmd === "neofetch") {
    return {
      lines: [
        { type: "kali", text: " ..............                                     mangalam@kali" },
        { type: "kali", text: "            ..,;:ccc,.                              -------------" },
        { type: "kali", text: "          ......''';lxO.                            OS:       Kali Rolling · MangalamOS" },
        { type: "kali", text: " .....''''..........,:ld;                           Host:     K.E.S. Shroff College, Mumbai" },
        { type: "kali", text: "            .';;;:::;,,.x,                          Kernel:   B.Sc. IT · Peak 9.01 SGPA" },
        { type: "info", text: `       ..'''.            0Xxoc:,.  ...              Shell:    zsh 5.9 + portfolio-tui` },
        { type: "info", text: `   ....                ,ONkc;,;cokOdc',.            Systems:  ${projects.length} Shipped Repositories` },
        { type: "info", text: `  .                   OMo           ':ddo.          Honors:   CIIE 1st & 3rd · Avishkar · SIH` },
        { type: "success", text: `                      dMc               :OO;        Stack:    React · Postgres · Kali · ESP32` },
      ],
    };
  }

  if (cmd === "pwd") {
    return { lines: [{ type: "info", text: "/home/mangalam/portfolio" }] };
  }

  if (cmd === "uname") {
    return {
      lines: [
        {
          type: "info",
          text: "Linux mangalam-kali 6.8.11-kali-amd64 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux",
        },
      ],
    };
  }

  if (cmd === "nmap") {
    return {
      lines: [
        { type: "kali", text: "Starting Nmap 7.95 ( https://nmap.org ) — Local Portfolio Services" },
        { type: "info", text: "PORT     STATE SERVICE       VERSION" },
        { type: "success", text: "443/tcp  open  https-react   RestroMart / KES LMS / MANGAUD Chat" },
        { type: "accent", text: "865/mhz  open  lora-ism      Stratavex & Drishtipath Sub-GHz Mesh" },
        { type: "info", text: "22/tcp   open  kali-audit    mg-fi wireless suite (aircrack/hashcat)" },
      ],
    };
  }

  if (cmd === "whoami") {
    return {
      lines: [
        { type: "heading", text: `${profile.name} — ${profile.title}` },
        { type: "info", text: `Location  : ${profile.location}` },
        { type: "info", text: `Academics : ${profile.subtitle}` },
        { type: "accent", text: `Bio       : ${profile.bio}` },
      ],
    };
  }

  if (cmd === "ls" || cmd === "projects") {
    const filter = (args[0] || "").toLowerCase();
    let list = projects;
    if (filter === "iot" || filter === "hardware") {
      list = projects.filter((p) => p.id === "drishtipath" || p.id === "stratavex");
    } else if (filter === "security" || filter === "crypto") {
      list = projects.filter((p) => ["mg-fi", "mangaud-chatting", "datatransfer"].includes(p.id));
    } else if (filter === "software" || filter === "web") {
      list = projects.filter(
        (p) => !["drishtipath", "stratavex", "mg-fi", "mangaud-chatting", "datatransfer"].includes(p.id)
      );
    }
    return {
      lines: [
        { type: "heading", text: `drwxr-xr-x  ${list.length} shipped systems (click any row or run \`cat <id>\`)` },
        ...list.map((p, idx) => ({
          type: "info",
          text: `  ${String(idx + 1).padStart(2, "0")}  ${p.id.padEnd(18)}  ${p.title.padEnd(23)}  ${p.facts}`,
          route: `/projects/${p.id}`,
        })),
      ],
    };
  }

  if (cmd === "cat" || cmd === "inspect") {
    const p = findProject(argStr);
    if (!p) {
      return {
        lines: [
          {
            type: "error",
            text: argStr
              ? `cat: '${argStr}': No such system. Run \`ls\` for valid IDs.`
              : "Usage: cat <project-id> (e.g. `cat restromart` or `cat drishtipath`)",
          },
        ],
      };
    }
    return {
      lines: [
        { type: "heading", text: `┌─ ${p.title.toUpperCase()} — ${p.subtitle}` },
        { type: "accent", text: `│ Facts    : ${p.facts}` },
        { type: "info", text: `│ Stack    : ${p.stack.join(" · ")}` },
        { type: "info", text: `│ Overview : ${p.description}` },
        ...(p.pipeline?.length
          ? [{ type: "accent", text: `│ Pipeline : ${p.pipeline.join(" -> ")}` }]
          : []),
        ...(p.demo ? [{ type: "success", text: `├─ Live Demo -> ${p.demo}`, href: p.demo }] : []),
        ...(p.link ? [{ type: "info", text: `├─ GitHub    -> ${p.link}`, href: p.link }] : []),
        { type: "success", text: `└─ Inspect full page -> /projects/${p.id}`, route: `/projects/${p.id}` },
      ],
    };
  }

  if (cmd === "sgpa" || cmd === "education") {
    const bsc = education[0];
    const sems = bsc?.semesters ?? [];
    const avg = sems.length
      ? (sems.reduce((sum, s) => sum + s.sgpa, 0) / sems.length).toFixed(2)
      : "8.11";
    return {
      lines: [
        { type: "heading", text: `${bsc?.degree || "B.Sc. IT"} — ${bsc?.org || "K.E.S. Shroff College"}` },
        ...sems.map((s) => ({
          type: s.sgpa >= 9 ? "heading" : "info",
          text: `  ${s.label.padEnd(11)} ${asciiBar(s.sgpa)}  ${s.sgpa.toFixed(2)} / 10.00`,
        })),
        { type: "success", text: `Cumulative Avg: ${avg} / 10.00 (Peak: 9.01 Sem IV)` },
        { type: "info", text: `HSC: 68.04% (2024) | SSC: 81.60% (2022)` },
      ],
    };
  }

  if (cmd === "awards" || cmd === "honors") {
    return {
      lines: [
        { type: "heading", text: "VERIFIED HONORS & COMPETITIONS" },
        ...awards.map((a) => ({ type: "accent", text: `  ★ ${a}` })),
      ],
    };
  }

  if (cmd === "skills") {
    const filter = argStr.toLowerCase();
    const list = filter
      ? skills.filter((c) => c.category.toLowerCase().includes(filter))
      : skills;
    if (!list.length) {
      return {
        lines: [{ type: "error", text: `No skill category matching '${argStr}'.` }],
      };
    }
    return {
      lines: [
        { type: "heading", text: "TECHNICAL CAPABILITIES MATRIX" },
        ...list.map((c) => ({
          type: "info",
          text: `  [${c.category}] -> ${c.items.join(", ")}`,
        })),
      ],
    };
  }

  if (cmd === "contact") {
    return {
      lines: [
        { type: "heading", text: "DIRECT REACH ENDPOINTS" },
        { type: "info", text: `  Email    : ${profile.email}`, href: `mailto:${profile.email}` },
        { type: "info", text: `  WhatsApp : ${profile.phone}`, href: "https://wa.me/918591681592" },
        { type: "info", text: `  GitHub   : ${profile.github}`, href: profile.github },
        { type: "info", text: `  LinkedIn : ${profile.linkedin}`, href: profile.linkedin },
        { type: "success", text: "Open interactive Contact form -> /contact", route: "/contact" },
      ],
    };
  }

  if (cmd === "resume") {
    const validRoles = ["general", "security", "fullstack", "iot", "database"];
    const lowerArgs = args.map((a) => a.toLowerCase());
    const matchedRole =
      lowerArgs
        .map((a) => a.replace(/^--/, ""))
        .find((a) => validRoles.includes(a)) || "general";
    const includePhoto = lowerArgs.includes("--photo") && !lowerArgs.includes("--no-photo");
    const wantsPdf =
      lowerArgs.includes("--pdf") || lowerArgs.includes("-p") || lowerArgs.includes("pdf");

    if (wantsPdf) {
      const { buildAtsResumePdf } = await import("@/lib/atsResume.js");
      trackResumeDownload("pdf", matchedRole, includePhoto ? "cli_photo" : "cli_text");
      const doc = await buildAtsResumePdf(matchedRole, includePhoto);
      const filename = `Mangalam-Gaud-Resume-${matchedRole.toUpperCase()}${
        includePhoto ? "-Photo" : ""
      }.pdf`;
      doc.save(filename);
      return {
        action: "download_pdf",
        lines: [{ type: "success", text: `Compiled & saved ${filename}` }],
      };
    }
    const route = `/resume?role=${encodeURIComponent(matchedRole)}&photo=${includePhoto ? "1" : "0"}`;
    return {
      action: "navigate",
      route,
      lines: [{ type: "success", text: `Opening Printable ATS Résumé sheet -> ${route}` }],
    };
  }

  if (cmd === "ui" || cmd === "theme" || cmd === "mode") {
    const next = (args[0] || "").toLowerCase();
    if (["arcade", "lab", "cli"].includes(next)) {
      setUiMode(next);
      return {
        action: "switch_ui",
        mode: next,
        lines: [{ type: "success", text: `Switched UI mode -> ${next.toUpperCase()}` }],
      };
    }
    return {
      lines: [{ type: "error", text: "Usage: ui <arcade | lab | cli>" }],
    };
  }

  const maybeProject = findProject(trimmed);
  if (maybeProject) {
    return executeCliCommand(`cat ${maybeProject.id}`);
  }

  return {
    lines: [
      {
        type: "error",
        text: `zsh: command not found: ${cmd}. Run \`help\`, \`--help\`, or \`man\`.`,
      },
    ],
  };
}
