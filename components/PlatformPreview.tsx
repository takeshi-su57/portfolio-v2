import { Cpu, FlaskConical, LineChart, ScanSearch, ShieldCheck } from "lucide-react";

const WIDTH = 560;
const HEIGHT = 132;
const MAX = 500;
const MIN = -250;

const leader = [
  0, -17, 24, -9, 16, -36, -21, 58, 19, 32, -42, -21, -73, -58, -101, -73, -86, -143, -111, -131,
  -111, -170, -134, -177, -152, -204, -137, -154, -100, -120,
];
const follower = [
  0, 52, 23, 79, 64, 113, 102, 21, 49, 14, 109, 77, 176, 155, 202, 160, 185, 230, 202, 284, 263,
  313, 284, 341, 311, 401, 350, 377, 353, 380,
];

const y = (value: number) => (((MAX - value) / (MAX - MIN)) * HEIGHT).toFixed(1);
const x = (index: number, count: number) => ((index / (count - 1)) * (WIDTH - 2) + 1).toFixed(1);
const line = (values: number[]) =>
  values.map((value, index) => `${index ? "L" : "M"}${x(index, values.length)} ${y(value)}`).join(" ");

const steps = [
  { Icon: ScanSearch, title: "Index", detail: "On-chain trades from 3 venues, 5 chains", state: "Live" },
  { Icon: Cpu, title: "Replay", detail: "Simulations leased to approved nodes", state: "Fleet" },
  { Icon: FlaskConical, title: "Validate", detail: "One run on unseen dates, fixed thresholds", state: "Verdict" },
  { Icon: ShieldCheck, title: "Paper trade", detail: "Passing candidates only, no live orders", state: "Gated" },
];

/* Illustrative snapshot of the LuckyPlan research flow, styled like the product. */
export function PlatformPreview() {
  const zero = y(0);

  return (
    <figure className="hero-visual" aria-labelledby="preview-title">
      <div className="window">
        <div className="window-top">
          <div>
            <LineChart size={16} aria-hidden="true" />
            <span>LuckyPlan research flow</span>
          </div>
          <span className="tag">Illustrative data</span>
        </div>
        <div className="window-body">
          <figcaption id="preview-title" className="window-title">
            From on-chain trades to a verdict
          </figcaption>
          <p className="window-subtitle">What I am building now, in four stages</p>
          <ol className="pipeline" role="list" style={{ marginTop: "1rem" }}>
            {steps.map(({ Icon, title, detail, state }) => (
              <li key={title}>
                <span className="step-icon">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <span>
                  <strong>{title}</strong>
                  <small>{detail}</small>
                </span>
                <span className="tag">{state}</span>
              </li>
            ))}
          </ol>
          <div className="chart-frame" aria-hidden="true">
            <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none">
              <defs>
                <linearGradient id="follower-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#34d399" stopOpacity="0.32" />
                  <stop offset="1" stopColor="#34d399" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0.02, 0.34, 0.667, 0.98].map((ratio) => (
                <line
                  key={ratio}
                  x1="0"
                  x2={WIDTH}
                  y1={HEIGHT * ratio}
                  y2={HEIGHT * ratio}
                  stroke="#d8e4da"
                  strokeDasharray="4 4"
                />
              ))}
              <path
                d={`${line(follower)} L${WIDTH - 1} ${zero} L1 ${zero} Z`}
                fill="url(#follower-fill)"
              />
              <path d={line(leader)} fill="none" stroke="#9daba3" strokeWidth="1.5" strokeLinejoin="round" />
              <path
                d={line(follower)}
                fill="none"
                stroke="#087a50"
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </svg>
            <div className="chart-legend">
              <span className="key key-green">Reverse-copy follower, after modeled fees</span>
              <span className="key">Leader</span>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
