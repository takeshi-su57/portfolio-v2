import {
  Activity,
  ArrowRight,
  Blocks,
  ChartNoAxesCombined,
  Cpu,
  Database,
  KeyRound,
  MonitorSmartphone,
  Network,
  ScanSearch,
  Server,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import {
  architectureFoundation,
  architectureLayers,
  features,
  type FeatureIcon,
} from "@/data/luckyplans";

const featureIcons: Record<FeatureIcon, LucideIcon> = {
  scan: ScanSearch,
  replay: ChartNoAxesCombined,
  devices: MonitorSmartphone,
  cpu: Cpu,
  terminal: Terminal,
  activity: Activity,
};

export function FeatureGrid() {
  return (
    <ul className="feature-grid" role="list">
      {features.map(({ icon, label, title, body, facts }) => {
        const Icon = featureIcons[icon];
        return (
          <li className="card feature-card" key={title}>
            <div className="feature-head">
              <span className="step-icon">
                <Icon size={19} aria-hidden="true" />
              </span>
              <span className="feature-label">{label}</span>
            </div>
            <h3>{title}</h3>
            <p>{body}</p>
            <dl className="fact-list">
              {facts.map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </li>
        );
      })}
    </ul>
  );
}

const layerIcons: LucideIcon[] = [Blocks, Server, Network, MonitorSmartphone];
const foundationIcons: LucideIcon[] = [Database, Cpu, KeyRound];

function Items({ items }: { items: [string, string][] }) {
  return (
    <ul className="architecture-items" role="list">
      {items.map(([name, detail]) => (
        <li key={name}>
          <strong>{name}</strong>
          <small>{detail}</small>
        </li>
      ))}
    </ul>
  );
}

export function ArchitectureDiagram() {
  return (
    <div className="architecture">
      <ol className="architecture-layers" role="list" aria-label="System layers">
        {architectureLayers.map(({ title, summary, items }, index) => {
          const Icon = layerIcons[index];
          return (
            <li className="architecture-layer" key={title}>
              <span className="step-icon">
                <Icon size={19} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{summary}</p>
              <Items items={items} />
              {index < architectureLayers.length - 1 ? (
                <ArrowRight className="architecture-arrow" size={17} aria-hidden="true" />
              ) : null}
            </li>
          );
        })}
      </ol>
      <div className="architecture-foundation">
        {architectureFoundation.map(({ title, summary, items }, index) => {
          const Icon = foundationIcons[index];
          return (
            <div className="architecture-layer" key={title}>
              <span className="step-icon">
                <Icon size={19} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{summary}</p>
              <Items items={items} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
