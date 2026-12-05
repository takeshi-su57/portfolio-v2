/*
 * LuckyPlan content. Product facts follow the public landing page
 * (https://luckyplans.xyz); the figures are counted from the repositories
 * in December 2026.
 */

export const luckyplan = {
  name: "LuckyPlan",
  url: "https://luckyplans.xyz",
  repoUrl: "https://github.com/takeshi-su57/luckyplans",
  tagline: "A research platform for perpetual-DEX trading",
  summary:
    "LuckyPlan indexes on-chain trades from perpetual DEXs, replays a trader's history under your own fees and portfolio limits, and validates algo strategies on unseen data before they trade. I designed and built it end to end.",
  role: "Founder and sole engineer",
  timeline: "Oct 2024 – Present",
  status: "In production, paper trading only",
  stack: [
    "TypeScript",
    "NestJS",
    "Next.js",
    "GraphQL",
    "Go",
    "gRPC",
    "PostgreSQL",
    "Redis",
    "ClickHouse",
    "MCP",
  ],
} as const;

export type FeatureIcon =
  | "scan"
  | "replay"
  | "flask"
  | "cpu"
  | "terminal"
  | "activity";

export interface Feature {
  icon: FeatureIcon;
  label: string;
  title: string;
  body: string;
  facts: [string, string][];
}

export const features: Feature[] = [
  {
    icon: "scan",
    label: "Data",
    title: "On-chain indexing and leaderboards",
    body: "Backend services follow trade events as blocks arrive and build each trader's position history. Leaderboards can be ranked at a historical cutoff, using only what was known at the time.",
    facts: [
      ["Venues", "Gains, GMX, Avantis"],
      ["Protocol versions", "gTrade v6 to v10"],
      ["Chains indexed", "5"],
    ],
  },
  {
    icon: "replay",
    label: "Simulation",
    title: "Trade replay with real costs",
    body: "Replay a leader's trades as a follower: mirrored or reversed, with modeled fees, a starting bankroll and exposure limits. The ledger shows which entries were rejected and what drove the result.",
    facts: [
      ["Modes", "Copy and reverse copy"],
      ["Cost model", "Fees and portfolio limits"],
      ["Output", "Trade-level ledger"],
    ],
  },
  {
    icon: "flask",
    label: "Algo trading",
    title: "Studies with a verdict",
    body: "Strategies are immutable versions backtested on frozen datasets. A study states its thresholds up front, runs once on unseen dates, and ends as pass, fail or inconclusive. Passing candidates paper trade.",
    facts: [
      ["Search", "Optuna on the fleet"],
      ["Verdicts", "Pass, fail, inconclusive"],
      ["Paper venue", "Hyperliquid"],
    ],
  },
  {
    icon: "cpu",
    label: "Compute",
    title: "A fleet of approved nodes",
    body: "Simulations and backtests run on independent nodes that never touch the database. Each has its own signing key, claims tasks on short leases, and is supervised by a small Go host over gRPC.",
    facts: [
      ["Node host", "Go, gRPC"],
      ["Scheduling", "Leases and heartbeats"],
      ["Upgrades", "One node first"],
    ],
  },
  {
    icon: "terminal",
    label: "Agents",
    title: "MCP tools for research agents",
    body: "An AI agent with an issued token can check configurations, start research runs, compare simulations and read reports. Tools share one permission list with the web API, with approvals and an audit trail.",
    facts: [
      ["MCP tools", "118"],
      ["Access", "Scoped tokens"],
      ["Controls", "Approvals and audit"],
    ],
  },
  {
    icon: "activity",
    label: "Operations",
    title: "Observability and safe releases",
    body: "Every service writes structured events to one catalog in ClickHouse, with health goals, alerts and a daily digest. Server upgrades are staged, verified, backed up and rolled back if health checks fail.",
    facts: [
      ["Event store", "ClickHouse"],
      ["Releases from CI", "110"],
      ["Rollback", "Automatic"],
    ],
  },
];

export interface DiagramLayer {
  title: string;
  summary: string;
  items: [string, string][];
}

export const architectureLayers: DiagramLayer[] = [
  {
    title: "Perpetual DEXs",
    summary: "Trade events and market data",
    items: [
      ["Gains Network", "gTrade v6 to v10"],
      ["GMX", "v1 and v2"],
      ["Avantis", "v1 and v2"],
      ["Hyperliquid", "Candles, order book and funding for paper trading"],
    ],
  },
  {
    title: "Backend services",
    summary: "One NestJS codebase, run as separate roles",
    items: [
      ["Copy trading", "Turns leader events into follower tasks"],
      ["Analytics", "Indexes finalized trades into PnL and leaderboards"],
      ["Algo trading", "Dispatches backtests and paper sessions"],
      ["Scheduler", "Queues simulation tasks for the fleet"],
    ],
  },
  {
    title: "API",
    summary: "One gateway for every client",
    items: [
      ["GraphQL", "Queries, mutations and live subscriptions"],
      ["MCP", "Scoped research tools for agents"],
      ["Node gateway", "Signed task and result exchange, gRPC"],
    ],
  },
  {
    title: "Clients",
    summary: "Where research is planned and reviewed",
    items: [
      ["Web app", "Next.js with wallet sign-in"],
      ["Research agents", "Any MCP client with an issued token"],
    ],
  },
];

export const architectureFoundation: DiagramLayer[] = [
  {
    title: "Data layer",
    summary: "Shared by the backend services and the API",
    items: [
      ["Postgres", "Plans, trade history, simulations and results"],
      ["Redis", "Service messaging and dispatch queues"],
      ["ClickHouse", "Structured event log for observability"],
    ],
  },
  {
    title: "Node fleet",
    summary: "Independent hosts that reach the platform only through the gateway",
    items: [
      ["Go host", "Supervises the engine, carries heartbeat and poll"],
      ["TypeScript engine", "Runs simulations, backtests and paper sessions"],
      ["Local cache", "History per venue and date range"],
    ],
  },
];

export interface Decision {
  label: string;
  title: string;
  body: string;
}

export const decisions: Decision[] = [
  {
    label: "Trust boundary",
    title: "Nodes never see the database",
    body: "A node holds its own signing key, waits for admin approval, and talks only to a gateway. Losing or compromising a node costs one leased task, which returns to the queue when its heartbeats stop.",
  },
  {
    label: "Language split",
    title: "Go controls, TypeScript calculates",
    body: "Simulation code stays in TypeScript, shared with the backend, so results cannot drift between server and node. Process supervision, upgrades and networking moved into a small static Go binary that behaves the same on Linux, Windows and macOS.",
  },
  {
    label: "Research integrity",
    title: "Thresholds first, one look at unseen data",
    body: "A study records its pass criteria at registration and evaluates the frozen candidate once on dates no earlier study used. Missing data or too few trades is inconclusive, never a pass.",
  },
  {
    label: "Reproducibility",
    title: "Every result can be traced",
    body: "Each run stores the strategy version, dataset checksum, engine revision and cost models, so an equity curve can be reopened months later and explained.",
  },
  {
    label: "Agent safety",
    title: "One permission list for people and agents",
    body: "MCP tools and the GraphQL API share the same permissions, ownership rules, approvals and audit log. An agent can start and cancel its own research runs, and nothing else without a grant.",
  },
  {
    label: "Solo operations",
    title: "Upgrades that undo themselves",
    body: "Server releases are staged with a checksum, preflight, backup and migration, then health-checked and rolled back automatically. Fleet upgrades go to one node first and halt if it does not return healthy.",
  },
];

export const scaleStats: { value: string; label: string }[] = [
  { value: "1,665", label: "Backend commits since October 2024" },
  { value: "115", label: "Backend pull requests merged in the 11 days to Dec 5, 2026" },
  { value: "1,480+", label: "Backend test cases across 233 spec files" },
  { value: "118", label: "MCP tools registered for research agents" },
  { value: "338", label: "GraphQL operations: queries, mutations and subscriptions" },
  { value: "83", label: "Database models in the Prisma schema" },
];

export const techStack: [string, string][] = [
  ["Backend", "NestJS 11, GraphQL (Apollo Server 5), Prisma 7, BullMQ, viem, TypeScript 6, Node.js 26"],
  ["Node host", "Go, Connect RPC over gRPC, protobuf"],
  ["Data", "PostgreSQL 17, Redis 7, ClickHouse, Parquet market data archive"],
  ["Web app", "Next.js 16, React 19, HeroUI, Tailwind CSS 4, Apollo Client, wagmi, lightweight-charts"],
  ["Research", "Model Context Protocol SDK, Optuna parameter search, Codex and Claude agent sessions"],
  ["Operations", "Docker, Traefik, GitHub Actions release pipeline, Telegram alerts"],
];

export const milestones: { period: string; title: string; body: string }[] = [
  {
    period: "2024",
    title: "The question",
    body: "A public leaderboard on Gains Network raised the question of whether on-chain trader behavior could be studied and copied. First commit in October.",
  },
  {
    period: "Mar 2025",
    title: "Working MVP",
    body: "Indexer, leaderboard, bots and plans running continuously on testnet. Leaderboard builds went from almost 10 hours to under 3 minutes with snapshots.",
  },
  {
    period: "2025",
    title: "Backtests meet real money",
    body: "A backtest engine and regression-based trader scoring, then live trading that lost money. The lesson shaped everything after: execution is not validation.",
  },
  {
    period: "May 2026",
    title: "V3 reset",
    body: "Removed almost half the codebase and rebuilt around leaderboards and simulation, with no deposit required.",
  },
  {
    period: "Late 2026",
    title: "Research platform",
    body: "Algo trading studies and paper trading, the node fleet with a Go host, MCP access for agents, observability, and the LuckyPlan rebrand.",
  },
];
