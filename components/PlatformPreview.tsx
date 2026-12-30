"use client";

import { LineChart } from "lucide-react";
import { useState } from "react";
import { STAGE_EVENT } from "@/components/Scene";

const WIDTH = 560;
const HEIGHT = 132;
const MAX = 500;
const MIN = -240;

type StageKey = "simulation" | "paper" | "live";

interface Stage {
  key: StageKey;
  name: string;
  hint: string;
  title: string;
  subtitle: string;
  metrics: { label: string; value: string; tone?: "positive" | "molten-figure" }[];
  legend: [string, string];
  main: number[];
  reference: number[];
  lossUsed: number;
  note: string;
}

const simulated = [
  0, 52, 23, 79, 64, 113, 102, 21, 49, 14, 109, 77, 176, 155, 202, 160, 185, 230, 202, 284, 263,
  313, 284, 341, 311, 401, 350, 377, 353, 380,
];
const leader = [
  0, 61, 30, 94, 79, 135, 124, 33, 66, 27, 136, 100, 214, 190, 246, 200, 229, 282, 251, 345, 322,
  381, 349, 416, 383, 486, 429, 461, 434, 466,
];
const paper = [
  0, 44, 19, 70, 61, 101, 96, 12, 40, 10, 97, 70, 160, 149, 188, 151, 171, 214, 194, 262, 249, 295,
  270, 322, 300, 377, 334, 355, 337, 361,
];
/* Real money is off: nothing has been sent, so its line stays at zero. */
const live = simulated.map(() => 0);

const stages: Stage[] = [
  {
    key: "simulation",
    name: "Simulation",
    hint: "Would it have worked?",
    title: "Replay the leader under my own rules",
    subtitle: "Real trade history, modeled fees, one account with limits",
    metrics: [
      { label: "Result after fees", value: "+$380", tone: "positive" },
      { label: "Copies taken", value: "212 of 260" },
      { label: "Max drawdown", value: "6.1%" },
    ],
    legend: ["Follower, after fees", "Leader"],
    main: simulated,
    reference: leader,
    lossUsed: 24,
    note: "Nothing can be lost here, so everything is ice.",
  },
  {
    key: "paper",
    name: "Paper run",
    hint: "Does it still work?",
    title: "The same rules on live prices",
    subtitle: "Real order books, signed orders, no money",
    metrics: [
      { label: "Result after fees", value: "+$361", tone: "positive" },
      { label: "Off the simulation", value: "5%" },
      { label: "Missed copies", value: "0" },
    ],
    legend: ["Paper run", "Its simulation"],
    main: paper,
    reference: simulated,
    lossUsed: 27,
    note: "A window has to land close to its simulation before the next stage opens.",
  },
  {
    key: "live",
    name: "Live",
    hint: "Real money",
    title: "Same path, same rules, real money",
    subtitle: "Off by default. Opens only after paper has passed",
    metrics: [
      { label: "Real money", value: "Off", tone: "molten-figure" },
      { label: "Real orders sent", value: "0" },
      { label: "Opens after", value: "Paper" },
    ],
    legend: ["Live, off", "Paper run"],
    main: live,
    reference: paper,
    lossUsed: 0,
    note: "No real order has been sent. The layout does not change when one is. Only the material does.",
  },
];

const POINTS = simulated.length;
const y = (value: number) => (((MAX - value) / (MAX - MIN)) * HEIGHT).toFixed(1);
const x = (index: number) => ((index / (POINTS - 1)) * (WIDTH - 2) + 1).toFixed(1);
const line = (values: number[]) =>
  values.map((value, index) => `${index ? "L" : "M"}${x(index)} ${y(value)}`).join(" ");

/* Illustrative snapshot of the path in LuckyPlans, from research to real money.
   Picking Live puts `fire` on the window: token values change, markup does not. */
export function PlatformPreview() {
  const [active, setActive] = useState<StageKey>("simulation");
  const stage = stages.find((item) => item.key === active) ?? stages[0];
  const onFire = stage.key === "live";

  function pick(key: StageKey) {
    setActive(key);
    window.dispatchEvent(new CustomEvent(STAGE_EVENT, { detail: key === "live" }));
  }

  return (
    <figure className="hero-visual" aria-label="The path from simulation to real money in LuckyPlans">
      <div className="stage-switch" role="group" aria-label="Choose a stage">
        {stages.map(({ key, name, hint }) => (
          <button
            key={key}
            type="button"
            className={key === "live" ? "stage-tile stage-tile-live" : "stage-tile"}
            aria-pressed={key === active}
            onClick={() => pick(key)}
          >
            <strong>{name}</strong>
            <small>{hint}</small>
          </button>
        ))}
      </div>
      <div className={onFire ? "window fire" : "window"}>
        <div className="window-top">
          <div>
            <LineChart size={16} aria-hidden="true" />
            <span>LuckyPlans</span>
          </div>
          <span className={onFire ? "tag tag-live" : "tag"}>Illustrative data</span>
        </div>
        <div className="window-body" aria-live="polite">
          {/* Remounted per stage, so the figures and the chart play in again. */}
          <div key={stage.key} className="stage-in">
          <p className="window-title">{stage.title}</p>
          <p className="window-subtitle">{stage.subtitle}</p>
          <dl className="metric-row">
            {stage.metrics.map(({ label, value, tone }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd className={tone}>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="chart-frame">
            <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="main-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--gain)" stopOpacity="0.26" />
                  <stop offset="1" stopColor="var(--gain)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0.02, 0.34, 0.667, 0.98].map((ratio) => (
                <line
                  key={ratio}
                  x1="0"
                  x2={WIDTH}
                  y1={HEIGHT * ratio}
                  y2={HEIGHT * ratio}
                  stroke="var(--line-strong)"
                  strokeDasharray="4 4"
                />
              ))}
              <path
                className="chart-fill"
                d={`${line(stage.main)} L${x(stage.main.length - 1)} ${y(0)} L1 ${y(0)} Z`}
                fill="url(#main-fill)"
              />
              <path
                d={line(stage.reference)}
                fill="none"
                stroke="var(--muted)"
                strokeOpacity="0.6"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                className="chart-line"
                pathLength={1}
                d={line(stage.main)}
                fill="none"
                stroke="var(--gain)"
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </svg>
            <div className="chart-legend">
              <span className="key key-green">{stage.legend[0]}</span>
              <span className="key">{stage.legend[1]}</span>
            </div>
          </div>
          <div className="heat">
            <p className="heat-label">
              <span>Loss limit used</span>
              <strong className="tnum">{stage.lossUsed}%</strong>
            </p>
            <div className="heat-track" aria-hidden="true">
              <div className="heat-fill" style={{ width: `${stage.lossUsed}%` }} />
            </div>
          </div>
          <p className="window-subtitle" style={{ marginTop: "0.9rem" }}>
            {stage.note}
          </p>
          </div>
        </div>
      </div>
    </figure>
  );
}
