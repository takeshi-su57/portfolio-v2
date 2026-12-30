/*
 * LuckyPlans content. Product facts follow the public landing page
 * (https://luckyplans.xyz); the figures are counted from the repositories
 * on December 24, 2026.
 */

export const luckyplans = {
  name: "LuckyPlans",
  url: "https://luckyplans.xyz",
  tagline: "Proof before real money, for copy trading on perpetual DEXs",
  summary:
    "LuckyPlans reads traders on six perpetual DEXs, replays their history under your own fees and account limits, and runs the plan on paper before real money can get near it. I designed and built it end to end.",
  role: "Founder and sole engineer",
  timeline: "Oct 2024 – Present",
  status: "Running on paper, real money off",
  stack: ["TypeScript", "Go", "PostgreSQL"],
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
    body: "Trades from EVM chains, Solana and Hyperliquid become one record format, with each trader's positions and profit. A leaderboard for a past date is ranked only on what was known at the time.",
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
    body: "Replay a leader's history the way a follower would have lived it, with modeled fees and one account's limits, so entries the account could not have taken show up as missed.",
    facts: [
      ["Costs", "Modeled fees"],
      ["Account", "One balance, with limits"],
      ["Output", "Trade-level ledger"],
    ],
  },
  {
    icon: "cpu",
    label: "Compute",
    title: "A fleet of approved machines",
    body: "Research runs on separate machines that join only after approval and are given work, not access. If one drops out, its work is done again somewhere else.",
    facts: [
      ["Joining", "Approved by an admin"],
      ["Failure", "Work is run again"],
      ["Upgrades", "One machine first"],
    ],
  },
  {
    icon: "terminal",
    label: "Agents",
    title: "Tools for research agents",
    body: "An AI agent with issued access can check a setup, start a run, compare results and read reports. It works under the same permissions as a person, with approvals and an audit trail.",
    facts: [
      ["Access", "Scoped"],
      ["Approvals", "By a person"],
      ["Record", "Audit trail"],
    ],
  },
  {
    icon: "devices",
    label: "Browser and desktop",
    title: "Agents you teach by showing",
    body: "Record a task in the browser and an agent learns the steps. Anything that submits, pays or deletes waits for a person.",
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
    body: "Every part reports what it is doing, with health goals, alerts and a daily summary. Releases roll back when health checks fail, and a daily copy of the data is kept off the server.",
    facts: [
      ["Releases from CI", "431"],
      ["Rollback", "Automatic"],
      ["Backups", "Daily, off the server"],
    ],
  },
];

export type GuardIcon = "shield" | "key" | "gauge" | "merge";

/* What stands between a simulation and real money. */
export const guards: { icon: GuardIcon; title: string; body: string }[] = [
  {
    icon: "shield",
    title: "Paper has to pass first",
    body: "Real money opens only after a paper run has traded and landed close to its simulation.",
  },
  {
    icon: "key",
    title: "Keys are kept apart",
    body: "The keys are held apart from the server, and an order that breaks the rules is not signed.",
  },
  {
    icon: "gauge",
    title: "One loss limit per account",
    body: "Every plan counts against the same limit, and it is checked before an order is sent.",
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

export interface Decision {
  label: string;
  title: string;
  body: string;
}

export const decisions: Decision[] = [
  {
    label: "Trust boundary",
    title: "Research machines get work, not access",
    body: "A machine joins only after approval. Losing one costs a job that is run again, not data.",
  },
  {
    label: "Money safety",
    title: "The server cannot sign",
    body: "The keys are held apart from the server, so a break-in on the server does not hand them over.",
  },
  {
    label: "Agent safety",
    title: "One set of permissions for people and agents",
    body: "An agent can run its own research and nothing else without a grant, and what it does is recorded.",
  },
  {
    label: "Solo operations",
    title: "Upgrades that undo themselves",
    body: "Releases are checked, backed up and health-checked, and they roll back automatically. Fleet upgrades go to one machine first.",
  },
];

export const scaleStats: { value: string; label: string }[] = [
  { value: "3,558", label: "Backend commits since October 2024" },
  { value: "575", label: "Backend pull requests merged from December 1 to 24, 2026" },
  { value: "4,184", label: "Backend tests passing in a full run on December 22" },
  { value: "431", label: "Backend releases published from CI" },
  { value: "581", label: "API operations: queries, mutations and subscriptions" },
  { value: "164", label: "Database models" },
];

export const techStack: [string, string][] = [
  ["Platform", "TypeScript, Go, PostgreSQL"],
  ["Client apps", "A Rust desktop app and a Chrome extension, both public"],
  ["Operations", "Automated releases with health checks and rollback"],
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
    body: "Indexer, leaderboard, bots and plans running continuously on testnet. Leaderboard builds went from almost 10 hours to under 3 minutes.",
  },
  {
    period: "2025",
    title: "Backtests meet real money",
    body: "A backtest engine and automatic trader scoring, then live trading that lost money. The lesson shaped everything after: execution is not validation.",
  },
  {
    period: "May 2026",
    title: "V3 reset",
    body: "Removed almost half the codebase and rebuilt around leaderboards and simulation, with no deposit required.",
  },
  {
    period: "Autumn 2026",
    title: "Research platform",
    body: "Research moved onto a fleet of machines, AI agents got supervised access, and the system learned to report on itself.",
  },
  {
    period: "Dec 2026",
    title: "One path to real money",
    body: "Solana and Hyperliquid joined the data. Paper and real money moved onto one guarded path, the client apps shipped, and the app was redesigned as ice and fire.",
  },
];
