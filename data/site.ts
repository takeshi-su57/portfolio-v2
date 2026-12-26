export const profile = {
  fullName: "Takeshi Suzuki",
  initials: "TS",
  role: "Senior Full-Stack Engineer and Founder of LuckyPlans",
  location: "Remote",
  githubUsername: "takeshi-su57",
  siteUrl: "https://takeshi-suzuki.vercel.app",
  resumePath: "/CV/resume.pdf",
  email: "takeshisuz57@gmail.com",
  socials: {
    github: "https://github.com/takeshi-su57",
    linkedin: "https://www.linkedin.com/in/takeshi-suzuki-449636248/",
  },
  seo: {
    defaultTitle: "Takeshi Suzuki | Senior Full-Stack Engineer, Founder of LuckyPlans",
    titleTemplate: "%s | Takeshi Suzuki",
    description:
      "Senior full-stack engineer building LuckyPlans, a platform that proves a copy-trading plan in simulation and on paper before it touches real money. Eight years shipping Web3, AI and SaaS products end to end.",
  },
} as const;

export interface Stat {
  value: string;
  label: string;
}

/* Figures for LuckyPlans are counted from the repositories (December 24, 2026). */
export const headlineStats: Stat[] = [
  { value: "8+", label: "Years shipping production software" },
  { value: "3,550+", label: "Backend commits on LuckyPlans since October 2024" },
  { value: "430+", label: "Backend releases published from CI" },
  { value: "4,100+", label: "Automated backend tests" },
];

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  highlights: string[];
}

export const experience: ExperienceItem[] = [
  {
    title: "Founder and Engineer",
    company: "LuckyPlans",
    period: "Oct 2024 – Present",
    highlights: [
      "Designed and built a copy-trading research platform that reads traders on six perpetual DEXs across EVM chains, Solana and Hyperliquid, replays their history under one account's fees and limits, and runs the result on paper with signed orders.",
      "Built the real-money path behind it, off by default: a separate signing vault, account-wide loss limits, and a rule that paper has to match its simulation first.",
      "Built a distributed compute fleet with signed, admin-approved nodes, leased tasks, a Go host over gRPC, and staged fleet upgrades.",
      "Opened the platform to AI agents through 166 MCP tools with shared permissions, approvals and an audit trail, and shipped a Chrome extension and a Rust desktop app that let agents work on a person's screen with their consent.",
    ],
  },
  {
    title: "Senior Full-Stack Engineer",
    company: "Contract and freelance",
    period: "Oct 2024 – Present",
    highlights: [
      "Delivered 5+ contract engagements for startups and independent product teams across full-stack, Web3 and AI-assisted development.",
      "Worked directly with founders to define scope, architect MVP features and ship launch-ready software, including an AI-agent connector platform for identity governance.",
      "Owned delivery from requirements through React and Next.js interfaces, NestJS and Express APIs, databases, CI/CD and cloud deployment.",
    ],
  },
  {
    title: "Senior Full-Stack Engineer, Web3 and DApp Development",
    company: "Webisoft",
    period: "May 2023 – Oct 2024",
    highlights: [
      "Built DApps for DeFi ecosystems including Gains Network, Velodrome and Uniswap V2 fork-based applications.",
      "Integrated wallet-connected flows and smart contract interactions with viem and wagmi on EVM networks.",
      "Built Web3 UX and blockchain indexers that connect frontends to on-chain data.",
    ],
  },
  {
    title: "Full-Stack Engineer, SaaS and Automation Products",
    company: "Webisoft",
    period: "May 2022 – Apr 2023",
    highlights: [
      "Developed features for GetBonzo and LeadAction across SMS and email automation workflows.",
      "Implemented 100+ backend endpoints for automation, user management, integrations and data operations.",
      "Built 20+ custom UI components and 17+ application pages, and supported CI/CD, containerized development, monitoring and cloud deployment.",
    ],
  },
  {
    title: "Senior Full-Stack Engineer",
    company: "Innovature.ai",
    period: "May 2020 – May 2022",
    highlights: [
      "Owned features across frontend interfaces, backend business logic, APIs, database workflows and production infrastructure.",
      "Built and maintained REST APIs with Express.js, TypeScript and MySQL for core product functionality.",
    ],
  },
  {
    title: "Frontend Engineer, then Junior Software Engineer",
    company: "Innovature.ai",
    period: "Feb 2018 – May 2020",
    highlights: [
      "Built production pages and reusable components from Figma designs, and delivered feature tickets and fixes through Agile workflows.",
    ],
  },
];

export const stackGroups: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "HeroUI", "Apollo Client", "wagmi", "WXT"],
  },
  {
    group: "Backend",
    items: ["Node.js", "NestJS", "GraphQL", "gRPC", "Go", "Rust", "Tauri", "BullMQ", "Prisma"],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "Redis", "ClickHouse", "Parquet", "MongoDB", "MySQL"],
  },
  {
    group: "Web3",
    items: ["EVM", "Solana", "Hyperliquid", "Sui", "Botanix", "viem", "Indexers", "Wallet flows"],
  },
  {
    group: "AI engineering",
    items: ["MCP", "Computer use", "Browser agents", "Claude Code", "Codex", "Agent supervision", "LangGraph", "RAG"],
  },
  {
    group: "Infrastructure",
    items: ["Docker", "GitHub Actions", "Traefik", "AWS", "GCP", "Kubernetes", "Terraform"],
  },
];
