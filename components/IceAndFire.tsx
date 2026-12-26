import { ArrowUpRight, GitMerge, Gauge, KeyRound, ShieldCheck, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { GitHubIcon } from "@/components/icons";
import { Scene } from "@/components/Scene";
import { type GuardIcon, clients, guards } from "@/data/luckyplans";

const guardIcons: Record<GuardIcon, LucideIcon> = {
  shield: ShieldCheck,
  key: KeyRound,
  gauge: Gauge,
  merge: GitMerge,
};

/* The step from ice to fire: what stands between a good simulation and money. */
export function Gate({ children }: { children?: ReactNode }) {
  return (
    <section className="fire fire-canvas section" data-world="fire" aria-labelledby="gate-title">
      <Scene layout="gate" />
      <div className="shell split">
        <div>
          <p className="eyebrow">Evidence before capital</p>
          <h2 id="gate-title" className="section-title">
            Research is ice. Real money is fire.
          </h2>
          <p className="section-description">
            In LuckyPlans, everything you can safely try again is cold and clear. The moment a page
            holds real money, the whole app turns to fire, so nobody mistakes one for the other.
          </p>
          <p className="section-description">
            The engineering follows the same line. The real-money path is built, switched off by
            default, and guarded by four rules that no page can skip.
          </p>
          {children}
        </div>
        <ul className="gate-grid" role="list">
          {guards.map(({ icon, title, body }) => {
            const Icon = guardIcons[icon];
            return (
              <li className="card" key={title}>
                <span className="step-icon">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* The two public client apps, with their source. */
export function ClientApps() {
  return (
    <ul className="duo" role="list">
      {clients.map(({ label, title, body, facts, href }) => (
        <li className="card feature-card" key={title}>
          <span className="feature-label">{label}</span>
          <h3 style={{ marginTop: 0 }}>{title}</h3>
          <p>{body}</p>
          <dl className="fact-list">
            {facts.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <a className="text-link" style={{ marginTop: "1.05rem" }} href={href} target="_blank" rel="noreferrer">
            <GitHubIcon size={15} /> Source on GitHub <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Sample({ live = false }: { live?: boolean }) {
  return (
    <div className="card sample">
      <p className="sample-head">
        Copy account <span className={live ? "tag tag-live" : "tag"}>{live ? "Live capital" : "Research"}</span>
      </p>
      <dl className="metric-row">
        <div>
          <dt>Result</dt>
          <dd className="positive">+$126</dd>
        </div>
        <div>
          <dt>Open copies</dt>
          <dd>4</dd>
        </div>
        <div>
          <dt>Drawdown</dt>
          <dd>2.3%</dd>
        </div>
      </dl>
      <div className="heat" style={{ marginTop: 0 }}>
        <p className="heat-label">
          <span>Loss limit used</span>
          <strong className="tnum">18%</strong>
        </p>
        <div className="heat-track" aria-hidden="true">
          <div className="heat-fill" style={{ width: "18%" }} />
        </div>
      </div>
    </div>
  );
}

/* One component rendered in both worlds: the design system's core rule. */
export function Worlds() {
  return (
    <div className="worlds">
      <div className="world">
        <Sample />
        <p className="world-note">
          <strong>Ice.</strong> White frost, clear glass and brand green. Used wherever a mistake
          costs nothing.
        </p>
      </div>
      <div className="world fire fire-canvas">
        <Sample live />
        <p className="world-note">
          <strong>Fire.</strong> Charcoal, smoked glass and ember. The same component with new
          token values. Profit stays green.
        </p>
      </div>
    </div>
  );
}
