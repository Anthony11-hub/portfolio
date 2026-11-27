export interface Feature {
  title: string;
  description: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: Feature[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface Project {
  title: string;
  description: string;
  slug: string;
  tags: string[];
  year: string;
  stack?: string[];
  status?: string;
  imageUrl?: string;
  gallery?: string[];
  videoUrl?: string;
  repoUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    title: "ZenPOS",
    description:
      "Multi-branch POS with unified inventory across physical and online-store channels, offline-capable cashier terminals, purchases, returns, expenses, customer debts and reports.",
    slug: "zenpos",
    tags: ["SaaS", "FullStack", "Retail"],
    year: "2026",
    stack: ["Next.js", "TypeScript", "Prisma", "MySQL", "Dexie (IndexedDB)"],
    status: "completed",
    imageUrl: "/shots/zenpos.png",
    videoUrl: "",
    repoUrl: "",
    liveUrl: "https://pos.antech.studio",
  },
  {
    title: "Zanipay",
    description:
      "Multi-paybill M-Pesa management: STK Push, B2C, B2B, Pochi, reversals and Daraja transaction reconciliation, with role-based access and audit logging.",
    slug: "zanipay",
    tags: ["Fintech", "FullStack"],
    year: "2026",
    stack: ["Next.js", "TypeScript", "Prisma", "MySQL", "Daraja API"],
    status: "completed",
    imageUrl: "/shots/zanipay.png",
    videoUrl: "",
    repoUrl: "",
    liveUrl: "https://zanipay.antech.studio",
  },
  {
    title: "Hawkeye",
    description:
      "Go CLI that tracks per-app CPU and RAM for pm2-managed Node apps on a Linux VPS.",
    slug: "hawkeye",
    tags: ["Open Source", "Go", "CLI"],
    year: "2026",
    stack: ["Go"],
    status: "in-progress",
    imageUrl: "/shots/hawkeye.png",
    videoUrl: "",
    repoUrl: "https://github.com/Anthony11-hub/hawkeye",
    liveUrl: "",
  },
  {
    title: "Flow Boards",
    description:
      "Job board with talent and recruiter dashboards. RabbitMQ pipelines handle AI resume screening and data normalization against custom criteria.",
    slug: "flow-boards",
    tags: ["AI", "FullStack", "Recruitment"],
    year: "2026",
    stack: ["Next.js", "Node.js", "PostgreSQL", "RabbitMQ", "LLM APIs"],
    status: "completed",
    imageUrl: "/shots/flow.png",
    videoUrl: "",
    repoUrl: "",
    liveUrl: "https://hr.antech.studio",
  },
  {
    title: "Collective Art",
    description:
      "Frontend website for an art-selling organization that also hosts events, with artwork collections, event listings and a responsive browsing experience.",
    slug: "collective-art",
    tags: ["Frontend", "Web App", "Art"],
    year: "2025",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "completed",
    imageUrl: "/shots/collective.png",
    videoUrl: "",
    repoUrl: "",
    liveUrl: "https://www.thecollectiveartcommunity.com",
  },
  {
    title: "Stur Solutions",
    description:
      "Construction company website showcasing architectural designs, structural planning and the company's building services.",
    slug: "stur-solutions",
    tags: ["Web App", "Frontend", "Construction"],
    year: "2025",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    imageUrl: "/shots/stur.png",
    videoUrl: "",
    repoUrl: "",
    liveUrl: "https://stursolutions.com",
  },
  {
    title: "Solecity",
    description:
      "E-commerce website for a shoe seller, with product browsing, inventory tracking, M-PESA payments and a mobile-friendly checkout.",
    slug: "solecity",
    tags: ["Ecommerce", "FullStack", "Retail"],
    year: "2025",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "MySQL",
      "Prisma",
      "Redis",
      "Typesense",
      "RabbitMQ",
      "Daraja API",
    ],
    imageUrl: "/shots/solecity.png",
    videoUrl: "",
    repoUrl: "",
    liveUrl: "https://www.solecity.store",
  },
  {
    title: "Easyconnect Billing System",
    description:
      "A complete Wi-Fi management and billing system featuring automated MikroTik user control, subscription packages, real-time monitoring, and seamless M-PESA payment tracking for hotspot businesses.",
    slug: "easyconnect",
    tags: ["SaaS", "FullStack", "Networking"],
    year: "2025",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "MySQL",
      "Redis",
      "MikroTik Router API",
      "Daraja API",
    ],
    imageUrl: "/shots/easyconnect.png",
    videoUrl: "",
    repoUrl: "",
    liveUrl: "",
  },
  {
    title: "Deriv Trading Site",
    description:
      "Deriv trading template extended with a copy-trading backend that mirrors leader trades to follower accounts, plus market analysis tools and a risk calculator.",
    slug: "deriv-trading-site",
    tags: ["Fintech", "FullStack", "Trading"],
    year: "2026",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "WebSockets",
      "Deriv API",
    ],
    status: "completed",
    imageUrl: "/shots/deriv.png",
    videoUrl: "",
    repoUrl: "",
    liveUrl: "https://www.fxtrack.site",
  },
  {
    title: "Aether",
    description:
      "Real-time web dashboard for Hawkeye showing live per-app CPU and RAM metrics from a Linux VPS.",
    slug: "aether",
    tags: ["Open Source", "Dashboard"],
    year: "2026",
    stack: ["Next.js", "Bun"],
    status: "not-started",
    imageUrl: "",
    videoUrl: "",
    repoUrl: "",
    liveUrl: "",
  },
  {
    title: "Silo",
    description:
      "In-memory key-value store written in Go with a custom query language, focused on fast get/set caching.",
    slug: "silo",
    tags: ["Open Source", "Go", "Database"],
    year: "2026",
    stack: ["Go"],
    status: "not-started",
    imageUrl: "",
    videoUrl: "",
    repoUrl: "",
    liveUrl: "",
  },
  {
    title: "Vortex",
    description:
      "Database management GUI for PostgreSQL and MySQL. Connects to a VPS over SSH or to local Docker databases to browse, query and edit data.",
    slug: "vortex",
    tags: ["Open Source", "Database", "GUI"],
    year: "2026",
    stack: [],
    status: "not-started",
    imageUrl: "",
    videoUrl: "",
    repoUrl: "",
    liveUrl: "",
  },
];

// Projects that are not started yet must not appear anywhere on the site.
export const visibleProjects = projects.filter(
  (project) => project.status !== "not-started",
);

export function formatStatus(status: string) {
  return status
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export const experience: Experience[] = [
  {
    role: "Founder & Lead Full-Stack Engineer",
    company: "Antech Studio",
    period: "Jan 2026 – Present",
    summary:
      "Independent software studio building end-to-end web applications, payment systems and AI platforms.",
    highlights: [
      {
        title: "AI-Powered HR & Job Board Platform",
        description:
          "Built an automated candidate screening platform using mammoth/pdf-parse to normalize unstructured resumes (PDF/Word/CSV) into a single database schema, integrated with an AI scoring engine for evaluating candidates against custom criteria.",
      },
      {
        title: "Multi-Branch POS & Integrated Online Store",
        description:
          "Architected a SaaS POS with unified inventory across physical and e-commerce channels, featuring offline-capable cashier terminals, sales/purchase returns, expense logging and M-Pesa invoice reconciliation.",
      },
      {
        title: "Multi-Paybill M-Pesa Management Dashboard",
        description:
          "Developed a multi-tenant payment platform handling STK Push, C2B, B2C and Pochi transactions with account-reference routing, RBAC and automated reconciliation.",
      },
      {
        title: "Deriv Copy-Trading & Terminal",
        description:
          "Built a Node.js/PostgreSQL copy-trading backend replicating leader trades across follower accounts in real time, integrated with WebSocket APIs for order streaming and manual trading controls.",
      },
    ],
  },
  {
    role: "Freelance Full-Stack Engineer",
    company: "Confidential client projects (NDA)",
    period: "Oct 2023 – Present",
    summary:
      "Delivered custom software systems, automated tools and business web applications directly for independent clients.",
    highlights: [
      {
        title: "EasyConnect Wi-Fi Billing & Router Management",
        description:
          "Architected an ISP management system integrating MikroTik routers via WireGuard VPN, with captive-portal Hotspot/PPPoE provisioning via M-Pesa STK Push.",
      },
      {
        title: "Scalable E-Commerce & Queue Architecture",
        description:
          "Built a full-stack store using Typesense search and RabbitMQ queue-based inventory locking to prevent race conditions on low-stock items.",
      },
      {
        title: "AI Telegram Bot & Web Platforms",
        description:
          "Built a Telegram customer-service bot using telegraf and LLM APIs, plus custom web applications for local businesses.",
      },
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Go", "Python", "SQL", "HTML5", "CSS3/SASS"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Zustand", "shadcn/ui"],
  },
  {
    category: "Backend & APIs",
    items: [
      "Node.js",
      "Express",
      "REST",
      "WebSockets",
      "GraphQL",
      "RabbitMQ",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Typesense",
    ],
  },
  {
    category: "AI & Data",
    items: [
      "LLM APIs",
      "Semantic Search/Embeddings",
      "Document Parsing (mammoth, pdf-parse)",
    ],
  },
  {
    category: "DevOps & Networking",
    items: [
      "Docker",
      "Podman",
      "Git",
      "Linux VPS",
      "WireGuard VPN",
      "MikroTik",
      "Vercel",
      "Cloudflare",
    ],
  },
];

export const education: Education[] = [
  {
    degree: "BSc Computer Science",
    institution: "Chuka University",
    period: "2019 – 2023",
  },
  {
    degree: "Kenya Certificate of Secondary Education",
    institution: "J.G Kierieni Secondary School",
    period: "2015 – 2018",
  },
];
