export interface CaseStudy {
  slug: string;
  title: string;
  kind: string;
  year: string;
  role: string;
  timeline: string;
  client: string;
  summary: string;
  imageUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  stack: string[];
  overview: string;
  scenario: string;
  problem: string;
  owned: string[];
  architecture: string[];
  challenges: string[];
  tradeoffs: string[];
  outcomes: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "fullsail",
    title: "FullSail",
    kind: "Sui DeFi DEX",
    year: "2024",
    role: "Senior Full-Stack Engineer",
    timeline: "Q2 2024 – Q4 2024",
    client: "Web3 DeFi startup",
    summary:
      "Launch-critical swap, liquidity and governance flows for a Sui DEX, with deterministic transaction states and recoverable wallet errors.",
    imageUrl: "/images/projects/fullsail/landing.png",
    liveUrl: "https://fullsail.finance/",
    liveLabel: "Live product",
    stack: ["Next.js", "NestJS", "Sui", "GraphQL", "AWS ECS"],
    overview:
      "FullSail is a Sui-based, ve(3,3)-inspired DEX focused on sustainable liquidity, voting and emissions mechanics.",
    scenario:
      "The launch deadline required stable swap, liquidity and vote flows for a marketing window while wallet failure handling was still inconsistent.",
    problem:
      "Translate complex DeFi mechanics into reliable UX while handling wallet and transaction-state complexity.",
    owned: [
      "Implemented deterministic transaction states across swap, liquidity and vote flows",
      "Integrated Sui-specific contract interaction adapters across product surfaces",
      "Built recoverable wallet error and timeout handling paths",
      "Coordinated release QA for launch-critical governance interactions",
    ],
    architecture: [
      "Next.js frontend",
      "NestJS API",
      "GraphQL data layer",
      "Sui RPC and contract interaction",
      "AWS ECS deployment",
    ],
    challenges: [
      "Sui object model integration",
      "Transaction state reliability",
      "Synchronizing product state with on-chain updates",
    ],
    tradeoffs: [
      "Separated chain-specific data adapters from UI logic",
      "Balanced live updates with API caching to reduce UX jitter",
    ],
    outcomes: [
      "Shipped campaign-critical DeFi flows in time for the launch window",
      "Improved transaction reliability with deterministic wallet and recovery states",
      "Reduced launch risk by separating Sui-specific adapters from core UI behavior",
    ],
  },
  {
    slug: "sonar",
    title: "Sonar.Trade",
    kind: "Algorithmic trading platform",
    year: "2024",
    role: "Senior Full-Stack Engineer",
    timeline: "Q1 2024 – Q3 2024",
    client: "Algorithmic trading product team",
    summary:
      "Extended an automated trading platform from EVM-only execution to EVM plus Solana without changing behavior for existing operators.",
    imageUrl: "/images/projects/sonartrade/landing.png",
    liveUrl: "https://sonar.trade/",
    liveLabel: "Live platform",
    stack: ["Next.js", "NestJS", "Solana", "PostgreSQL", "Prisma"],
    overview:
      "Sonar.Trade is an automated trading platform that expanded from EVM-only execution into multi-chain strategy support with Solana.",
    scenario:
      "The business needed Solana expansion while preserving the EVM strategy behavior already trusted in live automated trading.",
    problem:
      "Enable Solana-compatible strategy execution while keeping backward-compatible behavior for existing EVM users.",
    owned: [
      "Designed adapter boundaries for EVM and Solana execution differences",
      "Extended strategy orchestration APIs for multi-chain lifecycle management",
      "Updated configuration UX with stronger operator guardrails",
      "Protected legacy strategy behavior during rollout with compatibility checks",
    ],
    architecture: [
      "Next.js trading dashboard",
      "NestJS strategy API",
      "PostgreSQL and Prisma strategy persistence",
      "EVM and Solana execution adapters",
      "Cloud deployment with CI/CD",
    ],
    challenges: [
      "Normalizing chain-specific execution semantics",
      "Maintaining strategy reliability under asynchronous market updates",
      "Delivering UX improvements without breaking existing flows",
    ],
    tradeoffs: [
      "Used an adapter abstraction for chain differences at the cost of more orchestration complexity",
      "Prioritized compatibility and operator trust over faster feature expansion",
    ],
    outcomes: [
      "Enabled production strategy execution across both EVM and Solana",
      "Kept legacy strategy behavior backward-compatible for existing operators",
      "Reduced misconfiguration risk with clearer setup constraints and guardrails",
    ],
  },
  {
    slug: "tizz",
    title: "Tizz",
    kind: "Perpetual DEX",
    year: "2025",
    role: "Senior Full-Stack Engineer",
    timeline: "Q4 2024 – Q1 2025",
    client: "Perpetuals trading startup",
    summary:
      "Perp trading UX on Botanix backed by a custom indexer with checkpoints, replay-safe projections and reconciliation, where no subgraph existed.",
    imageUrl: "/images/projects/tizz/trade.png",
    stack: ["Next.js", "NestJS", "viem", "Botanix", "Redis"],
    overview:
      "Tizz is a perp trading product on Botanix that required custom indexing infrastructure to support real-time product behavior.",
    scenario:
      "Botanix had no hosted subgraph path, but traders still needed near real-time position accuracy and replay-safe recovery during provider lag.",
    problem:
      "With subgraph support unavailable, product reliability depended on a custom event ingestion and reconciliation pipeline.",
    owned: [
      "Implemented a block-scanning indexer with persistent cursor checkpoints",
      "Built idempotent event handlers and replay-safe projections",
      "Added reconciliation jobs for drift and recovery",
      "Integrated indexer outputs into trader-facing market and position views",
    ],
    architecture: [
      "Next.js perp trading frontend",
      "NestJS backend services",
      "Custom Botanix event indexer",
      "Redis-backed queueing and cache",
      "viem-based contract and event interaction",
    ],
    challenges: [
      "Designing reliable indexing without native subgraph infrastructure",
      "Handling reorg-like inconsistencies and sync drift",
      "Keeping UX state aligned with rapid on-chain event volume",
    ],
    tradeoffs: [
      "Accepted higher operational ownership in exchange for control over the indexer",
      "Prioritized data consistency and recovery flows over minimal backend complexity",
    ],
    outcomes: [
      "Built a custom Botanix indexer when hosted subgraph tooling was unavailable",
      "Added replay-safe projections, persistent checkpoints and reconciliation jobs",
      "Connected indexer outputs to trader-facing market and position views",
    ],
  },
];

export interface ArchiveRow {
  year: string;
  title: string;
  kind: string;
  role: string;
  stack: string[];
  status: string;
  href: string;
  linkLabel: string;
}

export const archive: ArchiveRow[] = [
  {
    year: "2024 – now",
    title: "LuckyPlans",
    kind: "Copy-trading research platform",
    role: "Founder and engineer",
    stack: ["NestJS", "Next.js", "Go", "gRPC", "ClickHouse"],
    status: "Production",
    href: "/projects/luckyplans",
    linkLabel: "Case study",
  },
  {
    year: "2026",
    title: "LuckyPlans desktop",
    kind: "Computer-use agent for Windows and Linux",
    role: "Founder and engineer",
    stack: ["Rust", "Tauri 2", "React", "TypeScript"],
    status: "Released",
    href: "https://github.com/takeshi-su57/desktop",
    linkLabel: "Source",
  },
  {
    year: "2026",
    title: "LuckyPlans Chrome extension",
    kind: "Browser agents taught by example",
    role: "Founder and engineer",
    stack: ["WXT", "Manifest V3", "React", "TypeScript"],
    status: "Released",
    href: "https://github.com/takeshi-su57/chrome-extension",
    linkLabel: "Source",
  },
  {
    year: "2025",
    title: "Tizz",
    kind: "Perpetual DEX",
    role: "Senior Full-Stack Engineer",
    stack: ["Next.js", "NestJS", "Botanix", "viem", "Redis"],
    status: "Production",
    href: "/projects/tizz",
    linkLabel: "Case study",
  },
  {
    year: "2025",
    title: "Klyro",
    kind: "AI and identity governance",
    role: "Founding Product Engineer (contract)",
    stack: ["React", "Golang", "LangGraph", "PostgreSQL", "ArgoCD"],
    status: "MVP",
    href: "http://klyro.security/",
    linkLabel: "Company site",
  },
  {
    year: "2024",
    title: "Sonar.Trade",
    kind: "Algorithmic trading platform",
    role: "Senior Full-Stack Engineer",
    stack: ["Next.js", "NestJS", "Solana", "PostgreSQL", "Prisma"],
    status: "Production",
    href: "/projects/sonar",
    linkLabel: "Case study",
  },
  {
    year: "2024",
    title: "FullSail",
    kind: "Sui DeFi DEX",
    role: "Senior Full-Stack Engineer",
    stack: ["Next.js", "NestJS", "Sui", "GraphQL", "AWS ECS"],
    status: "Production",
    href: "/projects/fullsail",
    linkLabel: "Case study",
  },
  {
    year: "2023",
    title: "Urbanmix",
    kind: "PropTech SaaS",
    role: "Full-Stack Engineer",
    stack: ["React", "Firebase", "D3.js", "MUI", "Cloud Functions"],
    status: "Production",
    href: "https://www.urbanmix.tech/",
    linkLabel: "Company site",
  },
];
