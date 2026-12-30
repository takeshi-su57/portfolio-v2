import {
  Activity,
  ChartNoAxesCombined,
  Cpu,
  MonitorSmartphone,
  ScanSearch,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { features, type FeatureIcon } from "@/data/luckyplans";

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
