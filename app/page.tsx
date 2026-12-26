import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import Link from "next/link";
import { ContactButton } from "@/components/Contact";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { PostList, WorkCard } from "@/components/Lists";
import { ClientApps, Gate } from "@/components/IceAndFire";
import { FeatureGrid } from "@/components/LuckyPlansBlocks";
import { Page } from "@/components/Page";
import { Scene } from "@/components/Scene";
import { PlatformPreview } from "@/components/PlatformPreview";
import { luckyplans } from "@/data/luckyplans";
import { experience, headlineStats, profile, stackGroups } from "@/data/site";
import { caseStudies } from "@/data/work";
import { getPosts } from "@/lib/blog";

const practices = [
  {
    title: "Write the spec before the code",
    body: "Each change starts as a short written design with the decisions and the risks. Agents and people work from the same document.",
  },
  {
    title: "Give agents scope, not trust",
    body: "Coding and research agents get scoped access, a written protocol and a sandbox. Their work arrives as a pull request with evidence.",
  },
  {
    title: "Verify in a sandbox, then release",
    body: "Changes are exercised against throwaway databases and side instances before they reach the live system.",
  },
  {
    title: "Make the system explain itself",
    body: "Structured events, health goals and alerts mean a problem is reported by the system before a user finds it.",
  },
];

export default async function HomePage() {
  const posts = await getPosts();
  const latestPosts = posts.slice(-3).reverse();

  return (
    <Page active="home">
      <section className="hero" aria-labelledby="hero-title">
        <Scene layout="hero" />
        <div className="shell hero-layout">
          <div>
            <p className="eyebrow pill">
              <span className="status-dot" aria-hidden="true" /> Founder-engineer · Web3 and AI systems
            </p>
            <h1 id="hero-title">
              I build systems that earn the right to{" "}
              <span className="live-word">go live.</span>
            </h1>
            <p className="hero-description">
              I&apos;m {profile.fullName}, a senior full-stack engineer with eight years in
              production. Today I build {luckyplans.name}, where a trading plan is proven in
              simulation, then on paper, before it can touch real money.
            </p>
            <div className="actions">
              <Link className="button button-primary" href="/projects/luckyplans">
                See LuckyPlans <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link className="button button-outline" href="/projects">
                Selected work
              </Link>
            </div>
            <div className="hero-meta">
              <a href={profile.socials.github} target="_blank" rel="noreferrer">
                <GitHubIcon size={16} /> GitHub
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon size={15} /> LinkedIn
              </a>
              <a href={profile.resumePath} target="_blank" rel="noreferrer">
                <FileText size={16} aria-hidden="true" /> Resume
              </a>
            </div>
          </div>
          <PlatformPreview />
        </div>
      </section>

      <section className="band" aria-label="Key figures">
        <dl className="shell stats">
          {headlineStats.map((stat) => (
            <div key={stat.label}>
              <dd>{stat.value}</dd>
              <dt>{stat.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section id="luckyplans" className="section shell" aria-labelledby="luckyplans-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">Current work · {luckyplans.name}</p>
            <h2 id="luckyplans-title" className="section-title">
              Proof first, then real money.
            </h2>
          </div>
          <p className="section-description">{luckyplans.summary}</p>
        </div>
        <FeatureGrid />
        <div className="note-row">
          <p>
            {luckyplans.name} runs on paper today. Real-money trading is built and stays off by
            default.
          </p>
          <div className="actions">
            <Link className="text-link" href="/projects/luckyplans">
              Read the case study <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a className="text-link" href={luckyplans.url} target="_blank" rel="noreferrer">
              luckyplans.xyz <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <Gate />

      <section className="section shell" aria-labelledby="clients-title">
        <p className="eyebrow">New in December 2026 · Public source</p>
        <h2 id="clients-title" className="section-title">
          Hands for the agents.
        </h2>
        <p className="section-description">
          Two apps let {luckyplans.name} work where people work. Both show what they are doing, and
          both can be stopped by the person at the screen.
        </p>
        <ClientApps />
      </section>

      <section className="band-tint section" aria-labelledby="practice-title">
        <div className="shell split">
          <div>
            <p className="eyebrow">How I work</p>
            <h2 id="practice-title" className="section-title">
              One engineer, run like a team.
            </h2>
            <p className="section-description">
              {luckyplans.name} is built by one person working with coding and research agents.
              From December 1 to 24, 2026, 575 backend pull requests were merged. That pace only
              holds with discipline around specifications, verification and operations.
            </p>
          </div>
          <div className="card panel">
            <h3 className="panel-title">The working loop</h3>
            <p className="panel-subtitle">The same four habits on every change.</p>
            <ol className="steps" role="list">
              {practices.map(({ title, body }, index) => (
                <li key={title}>
                  <span className="step-number" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h4>{title}</h4>
                    <p>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="work" className="section shell" aria-labelledby="work-title">
        <div className="section-head-link">
          <div>
            <p className="eyebrow">Client work</p>
            <h2 id="work-title" className="section-title">
              Shipped for other teams.
            </h2>
            <p className="section-description">
              Before and alongside {luckyplans.name}: DeFi and trading products where wallet
              reliability, chain data and launch dates all mattered.
            </p>
          </div>
          <Link className="text-link" href="/projects">
            All work and archive <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ul className="work-grid" role="list">
          {caseStudies.map((study) => (
            <WorkCard key={study.slug} study={study} />
          ))}
        </ul>
      </section>

      <section className="band section" aria-labelledby="writing-title">
        <div className="shell">
          <div className="section-head-link">
            <div>
              <p className="eyebrow">Writing</p>
              <h2 id="writing-title" className="section-title">
                Building LuckyPlans, in {posts.length} chapters.
              </h2>
              <p className="section-description">
                An engineer&apos;s account of two years: the first leaderboard, a backtest that
                looked too good, real money lost, a reset, and the platform that came after.
              </p>
            </div>
            <Link className="text-link" href="/blogs">
              Read the series <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <PostList posts={latestPosts} />
        </div>
      </section>

      <section id="experience" className="section shell" aria-labelledby="experience-title">
        <p className="eyebrow">Experience</p>
        <h2 id="experience-title" className="section-title">
          Eight years, frontend to infrastructure.
        </h2>
        <ol className="timeline" role="list">
          {experience.map((item) => (
            <li key={`${item.company}-${item.period}`}>
              <p className="timeline-period">{item.period}</p>
              <div>
                <h3>
                  {item.title} <span>· {item.company}</span>
                </h3>
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="band-tint section-tight" aria-labelledby="stack-title">
        <div className="shell">
          <div className="section-head-link">
            <div>
              <p className="eyebrow">Stack</p>
              <h2 id="stack-title" className="section-title">
                Tools I use in production.
              </h2>
            </div>
            <ContactButton className="button button-outline">Ask about a project</ContactButton>
          </div>
          <div className="stack-grid">
            {stackGroups.map(({ group, items }) => (
              <div className="card" key={group}>
                <h3>{group}</h3>
                <ul className="chips" role="list">
                  {items.map((item) => (
                    <li className="chip" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
}
