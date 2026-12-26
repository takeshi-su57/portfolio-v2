/*
 * LuckyPlans content. Product facts follow the public landing page
 * (https://luckyplans.xyz); the figures are counted from the repositories
 * on December 24, 2026.
 */

export const luckyplans = {
  name: "LuckyPlans",
  url: "https://luckyplans.xyz",
  repoUrl: "https://github.com/takeshi-su57/luckyplans",
  tagline: "Proof before real money, for copy trading on perpetual DEXs",
  summary:
    "LuckyPlans reads traders on six perpetual DEXs, replays their history under your own fees and account limits, and runs the plan on paper before real money can get near it. I designed and built it end to end.",
  role: "Founder and sole engineer",
  timeline: "Oct 2024 – Present",
  status: "In production on paper, real money off by default",
  stack: [
    "TypeScript",
    "NestJS",
    "Next.js",
    "GraphQL",
    "Go",
    "Rust",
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
  | "devices"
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
    title: "Six exchanges, one trade history",
    body: "Trades from EVM chains, Solana and Hyperliquid become one record format, with each trader's positions and profit. Leaderboards can be ranked at a past date, using only what was known then.",
    facts: [
      ["EVM", "Gains, GMX, Avantis"],
      ["Solana", "Jupiter, GMTrade"],
      ["Own chain", "Hyperliquid"],
    ],
  },
  {
    icon: "replay",
    label: "Simulation",
    title: "A replay that counts every cost",
    body: "Replay a leader as a follower, mirrored or reversed, with modeled fees. All venues draw on one account, so exposure limits and rejected entries show up the way they would in real life.",
    facts: [
      ["Modes", "Copy and reverse copy"],
      ["Account", "One balance, all venues"],
      ["Output", "Trade-level ledger"],
    ],
  },
  {
    icon: "cpu",
    label: "Compute",
    title: "A fleet of approved nodes",
    body: "Each simulation runs whole on one independent node that never touches the database. A node has its own signing key, claims work on short leases, and is supervised by a small Go host.",
    facts: [
      ["Node host", "Go, gRPC"],
      ["Scheduling", "Leases and heartbeats"],
      ["Upgrades", "One node first"],
    ],
  },
  {
    icon: "terminal",
    label: "Agents",
    title: "Tools for research agents",
    body: "An AI agent with an issued token can check a configuration, start a run, compare results and read reports. Its tools share one permission list with the web API, with approvals and an audit trail.",
    facts: [
      ["MCP tools", "166"],
      ["Access", "Scoped tokens"],
      ["Controls", "Approvals and audit"],
    ],
  },
  {
    icon: "devices",
    label: "Browser and desktop",
    title: "Agents you teach by showing",
    body: "Record a task in the browser and an agent learns it as fixed steps. Runs need no model while the pages still match, and anything that submits, pays or deletes waits for a person.",
    facts: [
      ["Browser", "Chrome extension"],
      ["Desktop", "Rust and Tauri app"],
      ["Control", "Off until allowed"],
    ],
  },
  {
    icon: "activity",
    label: "Operations",
    title: "A system that explains itself",
    body: "Every service writes structured events to one catalog, with health goals, alerts and a daily digest. Releases roll back when health checks fail, and a daily copy of the data is kept off the server.",
    facts: [
      ["Event store", "ClickHouse"],
      ["Releases from CI", "431"],
      ["Rollback", "Automatic"],
    ],
  },
];

export type GuardIcon = "shield" | "key" | "gauge" | "merge";

/* What stands between a simulation and real money. */
export const guards: { icon: GuardIcon; title: string; body: string }[] = [
  {
    icon: "shield",
    title: "Paper has to pass first",
    body: "A venue opens for real money only after a full paper window copied every trade, missed none and landed close to its simulation.",
  },
  {
    icon: "key",
    title: "Keys never leave the vault",
    body: "A separate process holds the keys. It rebuilds each order itself and refuses to sign one that does not match its own rules.",
  },
  {
    icon: "gauge",
    title: "One loss limit per account",
    body: "Every plan on every venue counts against the same limit, and it is checked before an order is sent. Closing a position is never blocked.",
  },
  {
    icon: "merge",
    title: "One path, not two",
    body: "Paper and real money run through the same code, so what was proven on paper is what goes live.",
  },
];

/* Public client apps. */
export const clients: {
  label: string;
  title: string;
  body: string;
  facts: [string, string][];
  href: string;
}[] = [
  {
    label: "In the browser",
    title: "Chrome extension",
    body: "Shares a page with the platform, records how a person does a task, and replays the learned steps with a visible cursor. The person can stop it at any point.",
    facts: [
      ["Built with", "WXT, Manifest V3, React 19"],
      ["Updates", "Installs its own releases"],
      ["Page control", "Off until allowed"],
    ],
    href: "https://github.com/takeshi-su57/chrome-extension",
  },
  {
    label: "On the desktop",
    title: "Desktop app",
    body: "A computer-use agent that sees the screen and works the mouse and keyboard. An amber frame shows when it has control, and one shortcut stops it from anywhere.",
    facts: [
      ["Built with", "Rust, Tauri 2, React"],
      ["Runs on", "Windows, Linux (X11)"],
      ["Control", "Off at every start"],
    ],
    href: "https://github.com/takeshi-su57/desktop",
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
    summary: "Where traders are read",
    items: [
      ["Gains, GMX, Avantis", "Contract events on EVM chains"],
      ["Jupiter, GMTrade", "Program data on Solana"],
      ["Hyperliquid", "Wallet fills, and the venue every copy trades on"],
    ],
  },
  {
    title: "Backend services",
    summary: "One NestJS codebase, run as separate roles",
    items: [
      ["Data", "Ingest, history and snapshot builds"],
      ["Analytics", "Leaderboards and simulation runs"],
      ["Copy trading", "Turns leader events into follower orders"],
      ["Virtual trading", "The paper venue, at live prices"],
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
    summary: "Where work is planned and reviewed",
    items: [
      ["Web app", "Next.js, wallet or email sign-in"],
      ["Chrome extension", "Shared pages and browser agents"],
      ["Desktop app", "Computer use, in Rust"],
      ["Research agents", "Any MCP client with a token"],
    ],
  },
];

export const architectureFoundation: DiagramLayer[] = [
  {
    title: "Data layer",
    summary: "Shared by the services and the API",
    items: [
      ["Postgres", "Trades, plans and results"],
      ["Append-only files", "Raw events, packed by month"],
      ["Redis", "Messages and dispatch queues"],
      ["ClickHouse", "Structured event log"],
    ],
  },
  {
    title: "Node fleet",
    summary: "Independent hosts, reached only through the gateway",
    items: [
      ["Go host", "Supervises the engine and its upgrades"],
      ["TypeScript engine", "Runs simulations and backtests"],
      ["Local history", "Month files kept in step with the server"],
    ],
  },
  {
    title: "Vault",
    summary: "A separate process that holds the keys",
    items: [
      ["Signs intents", "Rebuilds the order before signing it"],
      ["Own rules", "Nothing the server sends can widen them"],
      ["Audit log", "A record of the requests it decides"],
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
    label: "Money safety",
    title: "The server cannot sign",
    body: "The server asks for an action, not a signature. The vault builds the same order on its side and compares the two. A break-in on the server does not hand over the keys, and withdrawals need the owner's own wallet.",
  },
  {
    label: "Focus",
    title: "Read everywhere, trade in one place",
    body: "Leaders are read on six exchanges, but every copy trades on Hyperliquid. One venue to get right means one set of fees, fills and failure cases, and each copy keeps its own result inside a shared position.",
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
  { value: "3,558", label: "Backend commits since October 2024" },
  { value: "575", label: "Backend pull requests merged from December 1 to 24, 2026" },
  { value: "4,184", label: "Backend tests passing in a full run on December 22" },
  { value: "166", label: "MCP tools registered for agents" },
  { value: "581", label: "GraphQL operations: queries, mutations and subscriptions" },
  { value: "164", label: "Database models in the Prisma schema" },
];

export const techStack: [string, string][] = [
  ["Backend", "NestJS 11, GraphQL (Apollo Server 5), Prisma 7, BullMQ, viem, TypeScript 6, Node.js 26"],
  ["Node host", "Go, Connect RPC over gRPC, protobuf"],
  ["Data", "PostgreSQL 17, Redis 7, ClickHouse, month files packed with zstd"],
  ["Web app", "Next.js 16, React 19, HeroUI 3, Tailwind CSS 4, Apollo Client, wagmi, lightweight-charts"],
  ["Client apps", "Rust and Tauri 2 on the desktop, WXT and Manifest V3 in the browser"],
  ["Agents", "Model Context Protocol SDK, Codex and Claude agent sessions"],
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
    period: "Autumn 2026",
    title: "Research platform",
    body: "The node fleet with a Go host, MCP access for agents, observability, and the LuckyPlans name.",
  },
  {
    period: "Dec 2026",
    title: "One path to real money",
    body: "Solana and Hyperliquid joined the data. Paper and real money moved onto one guarded path with a signing vault, the client apps shipped, and the app was redesigned as ice and fire.",
  },
];
