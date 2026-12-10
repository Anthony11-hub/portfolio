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

export interface ProjectLink {
  label: string;
  href: string;
}

export type ProjectAccent =
  | "yellow"
  | "green"
  | "lilac"
  | "orange"
  | "blue"
  | "pink";

export interface Project {
  title: string;
  description: string;
  slug: string;
  tags: string[];
  category: string;
  year: string;
  stack: string[];
  status: string;
  accent: ProjectAccent;
  role: string;
  features: Feature[];
  links: ProjectLink[];
  designNotes?: Feature[];
  imageUrl?: string;
  gallery?: string[];
  videoUrl?: string;
}

export const projects: Project[] = [
  {
    title: "ZenPOS",
    description:
      "Multi-branch POS with unified inventory across physical and online-store channels, offline-capable cashier terminals, purchases, returns, expenses, customer debts and reports.",
    slug: "zenpos",
    tags: ["SaaS", "Retail"],
    category: "SaaS · Retail",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Prisma", "MySQL", "Dexie"],
    status: "completed",
    accent: "yellow",
    role: "Solo — design to deploy",
    imageUrl: "/shots/zenpos-landscape.png",
    gallery: ["/shots/zenpos-landscape.png"],
    videoUrl: "",
    features: [
      {
        title: "Unified inventory",
        description:
          "One stock pool shared by every physical branch and the online store, with per-branch visibility.",
      },
      {
        title: "Offline-capable terminals",
        description:
          "Cashier terminals keep selling through dropped connections and resync automatically when back online.",
      },
      {
        title: "Returns, debts & reports",
        description:
          "Purchases, returns, expenses, customer debts and branch reporting live in one back office.",
      },
    ],
    designNotes: [
      {
        title: "Offline-first cashier",
        description:
          "IndexedDB queues sales locally and a sync worker drains them when connectivity returns, so a dropped link never stops a sale.",
      },
      {
        title: "One inventory ledger",
        description:
          "Physical branches and the online store write to the same stock movement table, keeping availability aligned everywhere.",
      },
    ],
    links: [{ label: "Live", href: "https://pos.antech.studio" }],
  },
  {
    title: "Zanipay",
    description:
      "Multi-paybill M-Pesa management: STK Push, B2C, B2B, Pochi, reversals and Daraja transaction reconciliation, with role-based access and audit logging.",
    slug: "zanipay",
    tags: ["Fintech", "Payments"],
    category: "Fintech · Payments",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Prisma", "MySQL", "Daraja API"],
    status: "completed",
    accent: "green",
    role: "Solo — design to deploy",
    imageUrl: "/shots/zanipay-landscape.png",
    features: [
      {
        title: "Multi-paybill routing",
        description:
          "Manage several M-Pesa paybills from one dashboard with account-reference based routing.",
      },
      {
        title: "Full Daraja coverage",
        description:
          "STK Push, B2C, B2B, Pochi and reversals handled through a single transaction layer.",
      },
      {
        title: "Audit-ready access",
        description:
          "Role-based permissions and a complete audit log for every money movement.",
      },
    ],
    designNotes: [
      {
        title: "Idempotent callbacks",
        description:
          "Every Daraja callback is keyed by transaction ID, so retries cannot double-credit an account.",
      },
      {
        title: "Replayable audit trail",
        description:
          "Raw callbacks are stored before normalization, giving finance a complete record to reconcile against.",
      },
    ],
    links: [{ label: "Live", href: "https://zanipay.antech.studio" }],
  },
  {
    title: "Flow HR",
    description:
      "Job board with talent and recruiter dashboards. RabbitMQ pipelines handle AI resume screening and data normalization against custom criteria.",
    slug: "flow-boards",
    tags: ["AI", "Recruitment"],
    category: "AI · Recruitment",
    year: "2026",
    stack: ["Next.js", "Node.js", "PostgreSQL", "RabbitMQ", "LLM APIs"],
    status: "completed",
    accent: "lilac",
    role: "Solo — design to deploy",
    imageUrl: "/shots/flow-landscape.png",
    features: [
      {
        title: "Dual dashboards",
        description:
          "Separate talent and recruiter views for applications, shortlists and job pipelines.",
      },
      {
        title: "AI resume screening",
        description:
          "Candidate scoring against custom criteria with normalized PDF, Word and CSV parsing.",
      },
      {
        title: "Queue-based processing",
        description:
          "RabbitMQ workers keep resume parsing and AI scoring off the request path.",
      },
    ],
    designNotes: [
      {
        title: "Queue isolation",
        description:
          "Resume parsing and LLM scoring run in RabbitMQ workers, so uploads never block the web request.",
      },
      {
        title: "Normalized candidate schema",
        description:
          "PDF, Word and CSV inputs are flattened into one schema before scoring, keeping the AI prompt deterministic.",
      },
    ],
    links: [{ label: "Live", href: "https://hr.antech.studio" }],
  },
  {
    title: "Hawkeye",
    description:
      "Go CLI that tracks per-app CPU and RAM for pm2-managed Node apps on a Linux VPS.",
    slug: "hawkeye",
    tags: ["Open Source", "CLI"],
    category: "Open Source · CLI",
    year: "2026",
    stack: ["Go"],
    status: "in progress",
    accent: "orange",
    role: "Solo — design to deploy",
    imageUrl: "/shots/hawkeye-landscape.png",
    features: [
      {
        title: "Per-app metrics",
        description:
          "CPU and memory are broken down by app instead of showing one noisy VPS average.",
      },
      {
        title: "pm2-aware",
        description:
          "Reads pm2-managed Node processes directly and reports them in a compact terminal view.",
      },
      {
        title: "Lightweight by design",
        description:
          "A single Go binary with no agent, daemon or database to run on the server.",
      },
    ],
    designNotes: [
      {
        title: "Single binary",
        description:
          "Ships as one Go binary with no agent or daemon to install on the server.",
      },
      {
        title: "pm2-aware sampling",
        description:
          "Reads process-level stats and maps them back to pm2 app names, so the output matches how the app is actually run.",
      },
    ],
    links: [
      {
        label: "Repo",
        href: "https://github.com/Anthony11-hub/hawkeye",
      },
    ],
  },
  {
    title: "The Collective",
    description:
      "Frontend website for an art-selling organization that also hosts events, with artwork collections, event listings and a responsive browsing experience.",
    slug: "collective-art",
    tags: ["Frontend", "Art"],
    category: "Frontend · Art",
    year: "2025",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "completed",
    accent: "pink",
    role: "Solo — design to deploy",
    imageUrl: "/shots/collective-landscape.png",
    features: [
      {
        title: "Artwork collections",
        description:
          "Browsable collections that put the artwork first, from the gallery grid down to each piece.",
      },
      {
        title: "Event listings",
        description:
          "Upcoming events the organization hosts, presented alongside the work it sells.",
      },
      {
        title: "Responsive browsing",
        description:
          "Layouts that hold up from phone to desktop, so collections read well on any screen.",
      },
    ],
    links: [{ label: "Live", href: "https://www.thecollectiveartcommunity.com" }],
  },
  {
    title: "Stur Solutions",
    description:
      "Construction company website showcasing architectural designs, structural planning and the company's building services.",
    slug: "stur-solutions",
    tags: ["Frontend", "Construction"],
    category: "Frontend · Construction",
    year: "2025",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "completed",
    accent: "blue",
    role: "Solo — design to deploy",
    imageUrl: "/shots/stur-landscape.png",
    features: [
      {
        title: "Design showcase",
        description:
          "Architectural designs and structural planning work presented as a portfolio for prospective clients.",
      },
      {
        title: "Services overview",
        description:
          "Clear breakdown of the company's building services and how to get in touch.",
      },
      {
        title: "Responsive layout",
        description:
          "Mobile-friendly pages for clients browsing on site or on the go.",
      },
    ],
    links: [{ label: "Live", href: "https://stursolutions.com" }],
  },
  {
    title: "Solecity",
    description:
      "E-commerce website for a shoe seller, with product browsing, inventory tracking, M-PESA payments and a mobile-friendly checkout.",
    slug: "solecity",
    tags: ["Ecommerce", "Retail"],
    category: "Ecommerce · Retail",
    year: "2025",
    stack: [
      "Next.js",
      "MySQL",
      "Prisma",
      "Redis",
      "Typesense",
      "RabbitMQ",
      "Daraja API",
    ],
    status: "completed",
    accent: "green",
    role: "Solo — design to deploy",
    imageUrl: "/shots/solecity-landscape.png",
    features: [
      {
        title: "Fast product search",
        description:
          "Typesense-powered search and browsing across the shoe catalogue.",
      },
      {
        title: "Inventory tracking",
        description:
          "Stock levels tracked per product so low-stock items can't be oversold.",
      },
      {
        title: "M-PESA checkout",
        description:
          "Mobile-friendly checkout with M-PESA payments through the Daraja API.",
      },
    ],
    designNotes: [
      {
        title: "Queue-based inventory locking",
        description:
          "Checkout reservations go through RabbitMQ, which prevents race conditions when several buyers hit a low-stock item at once.",
      },
    ],
    links: [{ label: "Live", href: "https://www.solecity.store" }],
  },
  {
    title: "Hotspot Billing",
    description:
      "A complete Wi-Fi management and billing system featuring automated MikroTik user control, subscription packages, real-time monitoring, and seamless M-PESA payment tracking for hotspot businesses.",
    slug: "easyconnect",
    tags: ["SaaS", "Networking"],
    category: "SaaS · Networking",
    year: "2025",
    stack: [
      "Next.js",
      "MySQL",
      "Redis",
      "MikroTik Router API",
      "Daraja API",
    ],
    status: "completed",
    accent: "yellow",
    role: "Teamwork — design to deploy",
    imageUrl: "/shots/easyconnect-landscape.png",
    features: [
      {
        title: "Automated router control",
        description:
          "MikroTik users created, limited and removed automatically based on their subscription.",
      },
      {
        title: "Packages & M-PESA",
        description:
          "Subscription packages paid via M-PESA STK Push, with payments tracked against each user.",
      },
      {
        title: "Hotspot & PPPoE",
        description:
          "Captive-portal hotspot and PPPoE provisioning, with real-time monitoring of connected users.",
      },
    ],
    designNotes: [
      {
        title: "Routers over WireGuard",
        description:
          "MikroTik routers connect to the server through a WireGuard VPN, so the billing system can manage them without exposing their APIs publicly.",
      },
    ],
    links: [],
  },
  {
    title: "Deriv Trading",
    description:
      "Deriv trading template extended with a copy-trading backend that mirrors leader trades to follower accounts, plus market analysis tools and a risk calculator.",
    slug: "deriv-trading-site",
    tags: ["Fintech", "Trading"],
    category: "Fintech · Trading",
    year: "2026",
    stack: [
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "WebSockets",
      "Deriv API",
    ],
    status: "completed",
    accent: "lilac",
    role: "Solo — design to deploy",
    imageUrl: "/shots/deriv-landscape.png",
    features: [
      {
        title: "Copy trading",
        description:
          "Leader trades mirrored to follower accounts in real time.",
      },
      {
        title: "Market analysis tools",
        description:
          "Analysis tools and manual trading controls alongside the trading terminal.",
      },
      {
        title: "Risk calculator",
        description:
          "Size positions against account balance before placing a trade.",
      },
    ],
    designNotes: [
      {
        title: "WebSocket order streaming",
        description:
          "A Node.js/PostgreSQL backend listens to Deriv's WebSocket API and replicates each leader trade across follower accounts as it happens.",
      },
    ],
    links: [{ label: "Live", href: "https://www.fxtrack.site" }],
  },
  // Paused for now — uncomment when Silo and Vortex have public repos.
  // {
  //   title: "Silo",
  //   description:
  //     "In-memory key-value store written in Go with its own small query language, built for fast get/set caching.",
  //   slug: "silo",
  //   tags: ["Open Source", "Database"],
  //   category: "Open Source · Database",
  //   year: "2026",
  //   stack: ["Go"],
  //   status: "in progress",
  //   accent: "blue",
  //   role: "Solo — design to deploy",
  //   features: [
  //     {
  //       title: "In-memory key-value store",
  //       description:
  //         "Fast get/set operations held in memory, with a compact storage model built in Go.",
  //     },
  //     {
  //       title: "Small query language",
  //       description:
  //         "A purpose-built query language for reading, writing and inspecting keys without a client library.",
  //     },
  //     {
  //       title: "Caching focus",
  //       description:
  //         "Designed around low-latency caching rather than general-purpose persistence.",
  //     },
  //   ],
  //   designNotes: [
  //     {
  //       title: "In-memory first",
  //       description:
  //         "Keys live in memory with a compact command parser, keeping lookups fast for cache-style workloads.",
  //     },
  //     {
  //       title: "Small surface area",
  //       description:
  //         "The query language only exposes the primitives needed to get, set and inspect keys, which keeps the parser and server easy to reason about.",
  //     },
  //   ],
  //   links: [
  //     { label: "Repo", href: "https://github.com/Anthony11-hub" },
  //   ],
  // },
  // {
  //   title: "Vortex",
  //   description:
  //     "Database management GUI for PostgreSQL and MySQL. Connects to a VPS over SSH or to local Docker databases to browse, query and edit data.",
  //   slug: "vortex",
  //   tags: ["Open Source", "Database", "GUI"],
  //   category: "Open Source · Database",
  //   year: "2026",
  //   stack: ["Go", "PostgreSQL", "MySQL", "Docker"],
  //   status: "in progress",
  //   accent: "pink",
  //   role: "Solo — design to deploy",
  //   features: [
  //     {
  //       title: "PostgreSQL & MySQL",
  //       description:
  //         "Browse schemas, run queries and edit rows across both database engines from one GUI.",
  //     },
  //     {
  //       title: "Server or local",
  //       description:
  //         "Connect to a database on a VPS over SSH or to a local database running in Docker.",
  //     },
  //     {
  //       title: "Built for inspection",
  //       description:
  //         "A quick way to look inside production or development data without wiring up a full client.",
  //     },
  //   ],
  //   designNotes: [
  //     {
  //       title: "Connection isolation",
  //       description:
  //         "Each server or Docker target gets its own connection profile, so switching databases never reuses a stale session.",
  //     },
  //     {
  //       title: "Safe writes",
  //       description:
  //         "Edits are staged before commit, which avoids accidental changes while browsing production data.",
  //     },
  //   ],
  //   links: [
  //     { label: "Repo", href: "https://github.com/Anthony11-hub" },
  //   ],
  // },
];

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
    category: "Data",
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
  {
    category: "Payments",
    items: [
      "M-Pesa Daraja",
      "STK Push",
      "C2B / B2C / B2B",
      "Reconciliation",
    ],
  },
];

export const education: Education[] = [
  {
    degree: "BSc Computer Science",
    institution: "Chuka University",
    period: "2019 – 2023",
  },
];
