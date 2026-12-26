import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { GitHubIcon } from "@/components/icons";
import { PostList } from "@/components/Lists";
import { ClientApps, Gate, Worlds } from "@/components/IceAndFire";
import { ArchitectureDiagram, FeatureGrid } from "@/components/LuckyPlansBlocks";
import { Page } from "@/components/Page";
import { Scene } from "@/components/Scene";
import { PlatformPreview } from "@/components/PlatformPreview";
import { decisions, luckyplans, milestones, scaleStats, techStack } from "@/data/luckyplans";
import { getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "LuckyPlans case study",
  description:
    "How LuckyPlans is built: trade history from six perpetual DEXs, a replay engine on a node fleet, a guarded path to real money, agent tools, and the ice and fire design system.",
};

export default async function LuckyPlansPage() {
  const posts = await getPosts();
  const related = posts.filter((post) => [5, 14, 17].includes(post.chapter));

  return (
    <Page active="luckyplans">
      <section className="hero" aria-labelledby="lp-title">
        <Scene layout="hero" />
        <div className="shell hero-layout">
          <div>
            <Link className="crumb" href="/projects">
              <ArrowLeft size={15} aria-hidden="true" /> All work
            </Link>
            <p className="eyebrow pill">
              <span className="status-dot" aria-hidden="true" /> Current product · {luckyplans.timeline}
            </p>
            <h1 id="lp-title">
              LuckyPlans: <span style={{ whiteSpace: "nowrap" }}>proof before</span>{" "}
              <span className="live-word">real money.</span>
            </h1>
            <p className="hero-description">{luckyplans.summary}</p>
            <div className="actions">
              <a className="button button-primary" href={luckyplans.url} target="_blank" rel="noreferrer">
                Visit luckyplans.xyz <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="button button-outline" href={luckyplans.repoUrl} target="_blank" rel="noreferrer">
                <GitHubIcon size={16} /> Public repository
              </a>
            </div>
          </div>
          <PlatformPreview />
        </div>
      </section>

      <section className="band" aria-label="Project facts">
        <dl className="shell stats">
          <div>
            <dd style={{ fontSize: "1.25rem" }}>{luckyplans.role}</dd>
            <dt>Role</dt>
          </div>
          <div>
            <dd style={{ fontSize: "1.25rem" }}>{luckyplans.timeline}</dd>
            <dt>Timeline</dt>
          </div>
          <div>
            <dd style={{ fontSize: "1.25rem" }}>6 exchanges</dd>
            <dt>EVM chains, Solana and Hyperliquid</dt>
          </div>
          <div>
            <dd style={{ fontSize: "1.25rem" }}>On paper today</dd>
            <dt>Real money built, off by default</dt>
          </div>
        </dl>
      </section>

      <section className="section shell" aria-labelledby="problem-title">
        <div className="split">
          <div>
            <p className="eyebrow">The problem</p>
            <h2 id="problem-title" className="section-title">
              A good trader is not a good copy.
            </h2>
          </div>
          <div className="case-block">
            <p style={{ marginTop: 0 }}>
              Perpetual DEXs publish every trade, so a leaderboard can show wallets with years of
              steady profit. Copying them looks obvious and usually disappoints. The follower pays
              fees and spread the leader already absorbed, arrives after the best part of the
              curve, and has a different bankroll and risk limit.
            </p>
            <p>
              I learned that with real money in 2025. <strong>LuckyPlans exists to answer the
              question before any capital moves:</strong> under my fees, my limits and the
              prices I would really get, does this still work?
            </p>
          </div>
        </div>
      </section>

      <section className="band-tint section" aria-labelledby="what-title">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">What it does</p>
              <h2 id="what-title" className="section-title">
                Six systems, one research flow.
              </h2>
            </div>
            <p className="section-description">
              Each part was built because the one before it exposed a gap: data needed replay,
              replay needed compute, and a fleet with agents on it needed a way to explain itself.
            </p>
          </div>
          <FeatureGrid />
        </div>
      </section>

      <Gate />

      <section className="section shell" aria-labelledby="design-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">Design system</p>
            <h2 id="design-title" className="section-title">
              Ice and fire, one set of components.
            </h2>
          </div>
          <p className="section-description">
            I wanted a person to feel the difference between a test and real money before reading a
            word. So temperature carries that meaning, and nothing else changes: same layout, same
            components, same words. This site follows the same rule.
          </p>
        </div>
        <Worlds />
      </section>

      <section className="band section" aria-labelledby="architecture-title">
        <div className="shell">
        <div className="section-head">
          <div>
            <p className="eyebrow">Architecture</p>
            <h2 id="architecture-title" className="section-title">
              From on-chain trades to research.
            </h2>
          </div>
          <p className="section-description">
            Backend services turn trade events into each trader&apos;s position history. One API
            serves every client, a separate fleet runs the simulations, and a separate vault holds
            the keys.
          </p>
        </div>
        <ArchitectureDiagram />
        </div>
      </section>

      <section className="section shell" aria-labelledby="clients-title">
        <p className="eyebrow">Client apps · Public source</p>
        <h2 id="clients-title" className="section-title">
          Hands for the agents.
        </h2>
        <ClientApps />
      </section>

      <section className="band section" aria-labelledby="decisions-title">
        <div className="shell">
          <p className="eyebrow">Engineering decisions</p>
          <h2 id="decisions-title" className="section-title">
            The choices that shaped it.
          </h2>
          <ul className="duo" role="list" style={{ gridTemplateColumns: undefined }}>
            {decisions.map(({ label, title, body }) => (
              <li className="card" key={title}>
                <span className="feature-label">{label}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section shell" aria-labelledby="scale-title">
        <div className="split">
          <div>
            <p className="eyebrow">Scale</p>
            <h2 id="scale-title" className="section-title">
              The size of the work.
            </h2>
            <p className="section-description">
              Counted from the repositories on December 24, 2026. The backend and web app are
              private; the Chrome extension, desktop app and landing page are public.
            </p>
            <dl className="fact-list" style={{ marginTop: "1.5rem", fontSize: "0.88rem" }}>
              {techStack.map(([name, value]) => (
                <div key={name}>
                  <dt style={{ whiteSpace: "nowrap" }}>{name}</dt>
                  <dd style={{ fontWeight: 500 }}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <dl className="duo" style={{ marginTop: 0 }}>
            {scaleStats.map(({ value, label }) => (
              <div className="card" key={label}>
                <dd
                  className="tnum"
                  style={{ fontSize: "1.9rem", fontWeight: 650, letterSpacing: "-0.05em", lineHeight: 1.1 }}
                >
                  {value}
                </dd>
                <dt style={{ marginTop: "0.4rem", color: "var(--muted)", fontSize: "0.88rem", lineHeight: 1.5 }}>
                  {label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band-tint section" aria-labelledby="path-title">
        <div className="shell split">
          <div>
            <p className="eyebrow">How it got here</p>
            <h2 id="path-title" className="section-title">
              Two years, three versions.
            </h2>
            <p className="section-description">
              The product was rebuilt twice. Each version kept the data and dropped an assumption.
            </p>
            <Link className="text-link" href="/blogs" style={{ marginTop: "1.2rem" }}>
              Read the full story <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="card panel">
            <ol className="steps" role="list">
              {milestones.map(({ period, title, body }, index) => (
                <li key={title}>
                  <span className="step-number" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3>
                      {title} <span style={{ color: "var(--muted)", fontWeight: 500 }}>· {period}</span>
                    </h3>
                    <p>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section shell" aria-labelledby="related-title">
        <p className="eyebrow">Related writing</p>
        <h2 id="related-title" className="section-title">
          Three chapters to start with.
        </h2>
        <PostList posts={related} />
      </section>
    </Page>
  );
}
