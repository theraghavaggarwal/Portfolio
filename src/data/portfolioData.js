export const PROFILE = {
  name: "Raghav Aggarwal",
  shortName: "Raghav",
  role: "AI, RAG & Software Engineer",
  tagline: "Generative AI · LLMs · RAG · Data Analytics · Full-Stack",
  location: "Hisar, Haryana, India",
  email: "raghav_ra@outlook.com",
  phone: "+91 9499220642",
  phoneHref: "tel:+919499220642",
  portfolioUrl: "https://raghavaggarwal.vercel.app",
  resumeUrl:
    "https://drive.google.com/drive/folders/1al3Aq9FeUcD0FOFK8FFwclrMlMKkLKph?usp=sharing",
  summary:
    "Computer Science and Engineering graduate from VIT Vellore (CGPA: 8.58) with internship experience spanning Generative AI/RAG engineering at Minfy Technologies, MIS operations at Management Infotech Systems, and frontend web development at Rishan Infoskills. Experienced in Python, Machine Learning, NLP, LLMs, full-stack development, and teaching core programming fundamentals. Co-author of two peer-reviewed publications and inventor on two published patents. Open to Software Engineer, AI/ML Engineer, Backend, Full-Stack, and Data Engineering opportunities.",
};

export const SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    handle: "@theraghavaggarwal",
    category: "Code & Projects",
    href: "https://github.com/theraghavaggarwal",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/raghavaggarwal04",
    category: "Professional",
    href: "https://linkedin.com/in/raghavaggarwal04",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    handle: "u/theraghavaggarwal",
    category: "DSA & Problem Solving",
    href: "https://leetcode.com/u/theraghavaggarwal/",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@raghavaggarwal_04",
    category: "Personal Profile",
    href: "https://www.instagram.com/raghavaggarwal_04/",
  },
  {
    id: "devpage",
    label: "The Dev Notebook",
    handle: "@the.dev.notebook",
    category: "Instagram Dev Page",
    href: "https://www.instagram.com/the.dev.notebook/",
  },
];

export const HIGHLIGHTS = [
  { value: "700+", label: "LeetCode Problems", sub: "Data Structures & Algorithms" },
  { value: "2", label: "Research Publications", sub: "IEEE ICCNCT 2026 & IIIEOM" },
  { value: "2", label: "Published Patents", sub: "Cybersecurity & IoT Robotics" },
];

export const SKILL_CATEGORIES = [
  {
    id: "genai",
    title: "Generative AI & NLP",
    accent: "#f59e0b",
    items: [
      "LLMs",
      "RAG",
      "Semantic Search",
      "Hybrid Retrieval",
      "Prompt Engineering",
      "Embeddings",
      "Transformers",
      "BERT",
      "Contrastive Learning",
    ],
  },
  {
    id: "ai-ml",
    title: "AI / ML Frameworks",
    accent: "#fbbf24",
    items: [
      "PyTorch",
      "Hugging Face",
      "Sentence Transformers",
      "Scikit-learn",
      "Ollama",
    ],
  },
  {
    id: "programming",
    title: "Programming",
    accent: "#fcd34d",
    items: ["Python", "Java", "JavaScript", "SQL", "C++", "C"],
  },
  {
    id: "analytics",
    title: "Data Analytics",
    accent: "#38bdf8",
    items: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Data Preprocessing",
      "Exploratory Data Analysis",
      "Feature Engineering",
    ],
  },
  {
    id: "core-cs",
    title: "Core Computer Science",
    accent: "#fb923c",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    id: "web",
    title: "Web Technologies",
    accent: "#2dd4bf",
    items: ["React.js", "Node.js", "Express.js", "HTML5", "CSS3", "REST APIs"],
  },
  {
    id: "databases",
    title: "Databases",
    accent: "#34d399",
    items: ["MySQL", "MongoDB"],
  },
  {
    id: "tools",
    title: "Developer Tools",
    accent: "#a8a29e",
    items: ["Git", "GitHub", "Postman", "Linux", "VS Code"],
  },
];

export const EXPERIENCE = [
  {
    id: "minfy",
    role: "Associate Intern – AI Practice",
    company: "Minfy Technologies Private Limited",
    location: "Gurugram, Haryana, India",
    period: "Oct 2026 – Dec 2026 · 3 mos (Completed)",
    badge: "AI & RAG",
    bullets: [
      "Led applied R&D across Generative AI, NLP, LLMs, and RAG to deliver internal proof-of-concept solutions.",
      "Evaluated and fine-tuned dense retrieval models using contrastive BERT training across 20 domains to guide architecture decisions.",
      "Owned end-to-end delivery of a modular hybrid RAG platform supporting multi-workspace experimentation, REST APIs, and evaluation dashboards.",
    ],
  },
  {
    id: "mis",
    role: "MIS Executive",
    company: "Management Infotech Systems",
    location: "Hisar, Haryana, India",
    period: "Jun 2026 – Jul 2026 · 2 mos",
    badge: "MIS & Operations",
    bullets: [],
  },
  {
    id: "rishan",
    role: "Frontend Developer Intern",
    company: "Rishan Infoskills Private Limited",
    location: "Hisar, Haryana, India",
    period: "May 2025 – Jul 2025 · 3 mos",
    badge: "Frontend",
    bullets: [
      "Enhanced the user interface of responsive web applications using HTML, CSS, and JavaScript.",
    ],
  },
  {
    id: "iecs",
    role: "Software Development Trainer",
    company: "IECS Computer Education",
    location: "Hisar, Haryana, India",
    period: "Jun 2024 – Jul 2024 · 2 mos",
    badge: "Training",
    bullets: [
      "Conducted Python and C programming sessions for 40+ students covering programming fundamentals, OOP, and Data Structures.",
      "Designed 20+ coding assignments and 5+ mini-projects while mentoring students in debugging, logical thinking, and problem-solving.",
    ],
  },
];

export const PROJECTS = [
  {
    id: "syncon",
    title: "SyncOn – Private Music Synchronization Platform",
    category: "Full-Stack & Realtime",
    visibility: "private",
    date: "Dec 2026",
    visual: "image",
    img: "/syncon-cover.jpg",
    imgFit: "contain",
    imgBg: "#0B0A0F",
    metric: "OAuth 2.0 PKCE · AES-256-GCM",
    bullets: [
      "Built a private 1:1 Spotify listening dashboard enabling couples and friends to link accounts, view live activity, and voluntarily sync playback.",
      "Implemented Spotify OAuth 2.0 (PKCE) with server-side AES-256-GCM encrypted token storage, automatic refresh, and cross-tab BroadcastChannel leader election.",
      "Powered by Supabase PostgreSQL, Auth, and Realtime with atomic partnership RPCs, HTTP 429 exponential backoff, and Vitest unit tests.",
    ],
    tags: ["Next.js", "TypeScript", "Supabase", "Spotify API", "Tailwind CSS", "Vitest"],
    demoUrl: "https://synconlyra.vercel.app",
    demoLabel: "Live Demo",
  },
  {
    id: "maria-rag",
    title: "MARIA – Modular Multi-Workspace RAG Platform",
    category: "Generative AI & NLP",
    visibility: "public",
    date: "Dec 2026",
    visual: "image",
    img: "/maria-cover.png",
    imgFit: "contain",
    imgBg: "#F9FAFB",
    metric: "11 retrieval approaches · 20 domains",
    bullets: [
      "Benchmarked 11 retrieval strategies across 20 domains, combining lexical methods (TF-IDF, BM25) with fine-tuned BERT dense embeddings.",
      "Engineered a hybrid pipeline using Reciprocal Rank Fusion (RRF), Cross-Encoder reranking, and Ollama, validated on Meta’s CRAG dataset sample.",
      "Implemented configurable document ingestion, REST API endpoints, and multi-workspace dashboards for reproducible evaluation.",
    ],
    tags: ["RAG", "LLMs", "BERT", "BM25", "Ollama", "REST APIs"],
    link: "https://github.com/theraghavaggarwal/nlp_retrieval_to_crag",
    linkLabel: "GitHub",
  },
  {
    id: "qos-sdn",
    title: "QoS-Based Routing Framework for Software Defined Networks",
    category: "Networking & Optimization · IEEE",
    visibility: "public",
    date: "Mar 2026",
    visual: "sdn",
    metric: "12.1% throughput gain · 100+ experiments",
    bullets: [
      "Developed a QoS-aware routing framework using Python and Genetic Algorithms to optimize routing paths based on bandwidth, latency, and packet loss.",
      "Implemented fitness evaluation, selection, crossover, and mutation, integrating the algorithm with Mininet, Floodlight Controller, and OpenFlow.",
      "Conducted over 100 routing experiments, achieving a 12.1% improvement in throughput compared to traditional Dijkstra-based routing.",
    ],
    tags: ["Python", "Genetic Algorithms", "Mininet", "Floodlight", "OpenFlow"],
    link: "https://github.com/theraghavaggarwal/QoS-SDN-Routing",
    linkLabel: "GitHub",
  },
  {
    id: "support-agent",
    title: "AI Multi-Agent Support Ticket Generator",
    category: "Multi-Agent AI · IIIEOM",
    visibility: "private",
    date: "Sep 2025",
    visual: "agent",
    metric: "4 AI agents · BigQuery",
    bullets: [
      "Built a 4-agent AI pipeline (Email Monitor, Data Extraction, Database, and Response agents) automating IMAP inbox ingestion to ticket creation.",
      "Extracts structured fields (product, invoice, issue summary), performs sentiment and priority classification, and logs records into Google BigQuery.",
      "Generates and sends tone-matched acknowledgment emails with SLA timelines based on priority and customer sentiment.",
    ],
    tags: ["Python", "Multi-Agent AI", "BigQuery", "IMAP", "NLP"],
    demoUrl: "https://drive.google.com/file/d/1YrRcofngwDs0xKgA9MRV9wfUim8Pgn2H/view?usp=drive_link",
    demoLabel: "Read Paper",
  },
  {
    id: "lumivolt",
    title: "LumiVolt – Smart Energy Monitoring & Analytics System",
    category: "Data Analytics & Energy",
    visibility: "public",
    date: "Jun 2025",
    visual: "image",
    img: "/p1.png",
    metric: "3,000+ energy records analysed",
    bullets: [
      "Developed an energy monitoring and analytics system for analysing electricity consumption across multiple floors.",
      "Processed and analysed 3,000+ time-stamped energy records using Python, Pandas, and NumPy to identify consumption patterns and unusual usage.",
      "Developed interactive dashboards for monitoring energy consumption, solar generation, battery status, and grid usage to support data-driven decision-making.",
    ],
    tags: ["Python", "Django", "Pandas", "NumPy", "Plotly", "Scikit-learn"],
    link: "https://github.com/theraghavaggarwal/LumiVolt",
    linkLabel: "GitHub",
  },
  {
    id: "client-billing",
    title: "Client Billing System",
    category: "Desktop Software",
    visibility: "public",
    date: "Feb 2025",
    visual: "image",
    img: "/p4.png",
    metric: "Java & Swing billing utility",
    bullets: [
      "Developed using Core Java and Java Swing for managing billing, payment tracking, and invoice generation.",
      "Supports structured financial workflows with user roles and reporting.",
    ],
    tags: ["Java", "Java Swing", "OOP"],
    link: "https://github.com/theraghavaggarwal/software-project",
    linkLabel: "GitHub",
  },
  {
    id: "mern-student",
    title: "MERN Student Management System",
    category: "Full-Stack Web",
    visibility: "public",
    date: "Apr 2024",
    visual: "image",
    img: "/p2.png",
    metric: "End-to-end CRUD & REST API",
    bullets: [
      "Full-stack application for managing student records with a React frontend and Node.js, Express.js, and MongoDB backend.",
      "Implements RESTful APIs and Mongoose ODM for creating, viewing, updating, and organizing student data efficiently.",
    ],
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"],
    link: "https://github.com/theraghavaggarwal/Mern-Student-Management",
    linkLabel: "Frontend",
    secondaryLink: "https://github.com/theraghavaggarwal/mernstmgmt",
    secondaryLinkLabel: "Backend API",
    demoUrl: "https://mernstmgmtfe.vercel.app/",
    demoLabel: "Live Demo",
  },
];

export const PUBLICATIONS = [
  {
    id: "ieee-2026",
    kind: "IEEE Publication",
    venue: "ICCNCT 2026",
    title:
      "QoS-Based Routing Framework for Efficient Path Selection Using Genetic Algorithm",
    desc: "Peer-reviewed conference paper presenting the Genetic Algorithm QoS routing framework integrated with Mininet, Floodlight Controller, and OpenFlow.",
    link: "https://drive.google.com/file/d/1a6AzuFEyAGKQTJqqFce9HFy_NXuO1ubk/view?usp=drive_link",
  },
  {
    id: "iiieom",
    kind: "Research Publication",
    venue: "IIIEOM",
    title: "AI Based Multi-Agent System for Automatic Support Ticket Generation",
    desc: "Research publication exploring multi-agent AI workflows for automated classification and generation of support tickets.",
    link: "https://drive.google.com/file/d/1YrRcofngwDs0xKgA9MRV9wfUim8Pgn2H/view?usp=drive_link",
  },
];

export const PATENTS = [
  {
    id: "patent-ddos",
    title:
      "Real-Time Detection and Mitigation of Distributed Denial-of-Service (DDoS) Attacks System and Method Thereof",
    area: "Cybersecurity",
    desc: "Published patent detailing a system and method for real-time detection and mitigation of DDoS attacks.",
  },
  {
    id: "patent-robot",
    title:
      "An Autonomous Robotic Platform for Fire and Gas Safety Management and Method for Performing the Same",
    area: "IoT & Robotics",
    desc: "Published patent detailing an autonomous robotic platform for fire and gas safety monitoring and management.",
  },
];

export const CERTIFICATIONS = [
  {
    id: "azure-dp900",
    title: "Microsoft Azure Data Fundamentals",
    issuer: "Microsoft",
    date: "Jul 2024",
    link: "https://drive.google.com/file/d/1sUCgUjH9fdpRzJP-cPmhcCXkHZ08JkN6/view?usp=drive_link",
  },
  {
    id: "nptel-python",
    title: "The Joy of Computing using Python",
    issuer: "NPTEL",
    date: "Nov 2024",
    link: "https://drive.google.com/file/d/1uPOApbkf6SffwOknXPdHv6AZoqfFcTae/view?usp=drive_link",
  },
];

export const EDUCATION = [
  {
    id: "vit",
    degree: "B.Tech in Computer Science and Engineering",
    institution: "VIT Vellore",
    period: "September 2022 – May 2026",
    score: "CGPA: 8.58",
  },
  {
    id: "nyps",
    degree: "Higher Secondary (CBSE)",
    institution: "NYPS, Hisar, Haryana",
    period: "April 2021 – March 2022",
    score: "85.4%",
  },
  {
    id: "opjms",
    degree: "Secondary (CBSE)",
    institution: "OPJMS, Hisar, Haryana",
    period: "April 2019 – March 2020",
    score: "84.6%",
  },
];

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
