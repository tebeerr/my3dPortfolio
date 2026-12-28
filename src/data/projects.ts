export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  stack: string[];
  category: "AI/ML" | "Security" | "Web3" | "Full-Stack" | "DevOps";
  highlights: string[];
  github?: string;
  demo?: string;
  year: string;
  featured: boolean;
};

// Newest work first: the grid renders projects in this order.
export const projects: Project[] = [
  {
    slug: "mcp-threat-intelligence",
    title: "Threat Intelligence MCP Server",
    tagline: "IOC triage from Claude, with explainable verdicts",
    description:
      "A local MCP server that lets Claude check IPs, domains, URLs and file hashes against several threat-intelligence sources, then returns a verdict you can trace back to a rule.",
    longDescription:
      "The server gathers evidence from AlienVault OTX, URLhaus, VirusTotal and MITRE ATT&CK, correlates it, and applies four explicit risk rules. No LLM runs inside it: Claude picks the tool and writes the summary, while every verdict stays deterministic. It only makes passive lookups and rejects internal addresses before any external call. It can also extract indicators from Wazuh alerts; that connector is tested with mocks and has not yet run against a live indexer.",
    stack: ["Python", "MCP", "VirusTotal", "AlienVault OTX", "URLhaus", "MITRE ATT&CK", "Wazuh", "SQLite"],
    category: "Security",
    highlights: [
      "Five MCP tools for indicators, ATT&CK techniques and Wazuh alerts",
      "Sources queried in parallel, so one failing source never blocks a report",
      "Private and internal values never leave the machine",
    ],
    github: "https://github.com/tebeerr/mcp-threat-intelligence-server",
    year: "2026",
    featured: true,
  },
  {
    slug: "sentinel",
    title: "Sentinel",
    tagline: "Automated web pentest console",
    description:
      "Start a scan against an authorized target, follow its 10 phases live, and review the findings and reports without touching a terminal.",
    longDescription:
      "Sentinel is a React and Node.js console around PentestKit, a Python engine that chains tools such as nmap, gobuster, nikto and sqlmap into one 10-phase engagement. Findings stream to the dashboard while the scan runs. Recent work split the engine into a modular package and added user accounts, Google sign-in, a searchable scan history and a redesigned HTML report. For authorized targets only.",
    stack: ["React 19", "TypeScript", "Node.js", "Python", "SQLite", "Docker", "nmap", "sqlmap", "nikto", "gobuster"],
    category: "Security",
    highlights: [
      "Live findings streamed to the dashboard during a scan",
      "Accounts with scrypt password hashing and Google sign-in",
      "Scan history with filters, plus JSON and HTML reports",
    ],
    github: "https://github.com/tebeerr/auto-pentest",
    year: "2026",
    featured: true,
  },
  {
    slug: "valuer",
    title: "Valuer",
    tagline: "Used-car price prediction dashboard",
    description:
      "Enter a car's details and get a predicted price in Tunisian dinars, recalculated as you type, with the reasons behind it.",
    longDescription:
      "Valuer is a team project that turns a machine-learning notebook into a usable product. A FastAPI service trains and serves linear and Lasso regression models on 8,510 CarDekho listings, and a React dashboard shows the estimate, an 80% price band and what each input contributes. The models learned Indian prices that are converted to dinars, so estimates do not reflect the Tunisian market.",
    stack: ["Python", "scikit-learn", "FastAPI", "React", "TypeScript", "Vite"],
    category: "AI/ML",
    highlights: [
      "R² of 0.815 on held-out prices with linear regression",
      "Exact per-feature breakdown of every estimate",
      "Price curve across model years",
    ],
    github: "https://github.com/tebeerr/price_cars_predictor",
    year: "2026",
    featured: true,
  },
  {
    slug: "ats-resume-analyzer",
    title: "ATS Resume Analyzer",
    tagline: "Private, explainable resume scoring",
    description:
      "Upload a PDF or DOCX resume, compare it with a job description, and see what lowers its ATS compatibility score.",
    longDescription:
      "A local-first app for checking how clearly a resume can be parsed and how closely it matches a job. FastAPI parses the document in memory and scores it with deterministic rules, and a React dashboard explains each issue. The analysis history stays in a local SQLite database. The score is an explainable signal, not an employer's own rating.",
    stack: ["React", "TypeScript", "FastAPI", "Python", "SQLAlchemy", "SQLite", "Docker"],
    category: "Full-Stack",
    highlights: [
      "Separate scores for parsing, keywords, job match, skills and formatting",
      "Files checked by extension, MIME type, signature and size",
      "Analysis history with text report export",
    ],
    github: "https://github.com/tebeerr/perso-ats",
    year: "2026",
    featured: true,
  },
  {
    slug: "facelock",
    title: "FaceLock",
    tagline: "Face recognition for Windows sessions",
    description:
      "Local face recognition that guards a Windows session and locks it when the enrolled user leaves or a stranger appears.",
    longDescription:
      "FaceLock replaces password-based screen locking with face recognition that runs entirely on the device. A guardian loop watches who is at the screen, and a fullscreen guard checks the face at logon. Face embeddings are encrypted with AES-256-GCM in a local SQLite database, and audit logs are signed to reveal tampering. An academic prototype, not a replacement for Windows sign-in.",
    stack: ["Python", "OpenCV", "dlib", "SQLite", "AES-256-GCM", "PyInstaller"],
    category: "Security",
    highlights: [
      "Encrypted face embeddings, with no raw images stored",
      "Role-based access and HMAC-signed audit logs",
      "Built-in FAR, FRR and EER evaluation",
    ],
    github: "https://github.com/tebeerr/FaceLock",
    year: "2026",
    featured: true,
  },
  {
    slug: "ai-soc",
    title: "AI-Powered SOC",
    tagline: "Wazuh + ML threat detection",
    description:
      "Security Operations Center built on Wazuh, augmented with ML modules for anomaly detection and intelligent alert triage.",
    longDescription:
      "Academic capstone fusing a Wazuh SIEM deployment with custom machine-learning detectors. Wazuh agents stream telemetry into Elastic, while a Python pipeline scores events for anomalous patterns and enriches alerts before they hit the analyst dashboard.",
    stack: ["Wazuh", "Python", "Elastic", "Docker", "Linux", "ML"],
    category: "Security",
    highlights: [
      "Wazuh agents + Elastic stack pipeline",
      "ML scoring layer for alert triage",
      "Hardened CentOS sensor nodes",
    ],
    year: "2025",
    featured: true,
  },
  {
    slug: "ragfy",
    title: "RAGfy",
    tagline: "LLM chatbot with retrieval-augmented generation",
    description:
      "A Python chatbot powered by LLaMA, LangChain and Groq with a full RAG architecture. Query your own documents in natural language.",
    longDescription:
      "RAGfy combines a Groq-accelerated LLaMA backend with LangChain orchestration to build a context-aware document chatbot. Documents are chunked, embedded and indexed locally, then retrieved at query time to ground every response in source material. Streamlit front-end with an editable chat history.",
    stack: ["Python", "LangChain", "LLaMA", "Groq", "Streamlit", "FAISS"],
    category: "AI/ML",
    highlights: [
      "Answers grounded in the documents you upload",
      "Fast inference through the Groq API",
      "Local embeddings indexed with FAISS",
    ],
    github: "https://github.com/tebeerr/RAGfy",
    year: "2025",
    featured: true,
  },
  {
    slug: "safeclub",
    title: "SafeClub",
    tagline: "On-chain treasury for a student club",
    description:
      "A Solidity treasury contract for a student club: members propose expenses, vote on them, and the contract pays the approved ones.",
    longDescription:
      "SafeClub holds a club's funds in a smart contract instead of one person's account. The owner manages the member list, any member can submit a spending proposal with a deadline, and each member votes once. A proposal with a majority of the votes cast can be executed, which sends the funds and records the payment on-chain.",
    stack: ["Solidity", "Hardhat", "OpenZeppelin", "Ethereum", "JavaScript"],
    category: "Web3",
    highlights: [
      "One vote per member on each proposal",
      "Payouts protected against reentrancy",
      "Hardhat test suite",
    ],
    github: "https://github.com/tebeerr/safeClub--Solidity-",
    year: "2025",
    featured: false,
  },
  {
    slug: "gns3-mpls-vpn",
    title: "GNS3 MPLS VPN Lab",
    tagline: "IP/MPLS VPN topology with OSPF + MP-BGP VPNv4",
    description:
      "Service-provider grade MPLS VPN simulation in GNS3 — OSPF in the core, MP-BGP VPNv4 between PE routers, isolated customer VRFs.",
    longDescription:
      "A multi-router GNS3 lab modeling a carrier backbone. PE routers run MP-BGP VPNv4 to exchange customer routes, LDP distributes labels, OSPF carries the IGP, and each customer site lives inside its own VRF. Lab includes failure injection and convergence measurement.",
    stack: ["GNS3", "MPLS", "MP-BGP", "OSPF", "Cisco IOS"],
    category: "Security",
    highlights: [
      "MP-BGP VPNv4 between PE routers",
      "Per-customer VRF isolation",
      "Sub-second OSPF convergence",
    ],
    year: "2024",
    featured: true,
  },
  {
    slug: "ad-hardening",
    title: "Active Directory Hardening",
    tagline: "CentOS + Ansible automation for AD security policies",
    description:
      "Automated baseline-hardening playbooks for Windows AD environments, paired with CentOS jump-host configuration.",
    longDescription:
      "A set of Ansible playbooks that apply CIS-aligned hardening to Active Directory: GPO baselines, audit policies, privileged group cleanup, LAPS rollout, and Kerberos hardening. CentOS jump-hosts are configured identically across the fleet.",
    stack: ["Ansible", "Active Directory", "Windows Server", "CentOS", "PowerShell"],
    category: "DevOps",
    highlights: [
      "Idempotent CIS-aligned playbooks",
      "Centralized audit policy",
      "LAPS + Kerberos hardening",
    ],
    year: "2024",
    featured: false,
  },
  {
    slug: "gestion-cours",
    title: "Système de Gestion des Cours",
    tagline: "Student course management platform",
    description:
      "A Symfony platform where administrators, professors and students manage classes, courses, enrolments and exam grades.",
    longDescription:
      "A Symfony 6.4 application with a separate space for each role. Administrators manage users and assign students to classes, professors run courses and publish exam grades, and students follow their own classes. Doctrine handles the MySQL data model and Twig renders the interface.",
    stack: ["PHP", "Symfony 6.4", "Doctrine", "MySQL", "Twig"],
    category: "Full-Stack",
    highlights: [
      "Role hierarchy for administrators, professors and students",
      "Exam creation and grade entry",
      "Student enrolment by class",
    ],
    github: "https://github.com/tebeerr/Systeme-de-Gestion-des-Cours-etudiants",
    year: "2025",
    featured: false,
  },
];
