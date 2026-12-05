import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Page } from "@/components/Page";
import { caseStudies } from "@/data/work";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  return study ? { title: `${study.title} case study`, description: study.summary } : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();

  const others = caseStudies.filter((item) => item.slug !== study.slug);

  return (
    <Page active="work">
      <section className="page-hero">
        <div className="shell page-hero-inner">
          <Link className="crumb" href="/projects">
            <ArrowLeft size={15} aria-hidden="true" /> All work
          </Link>
          <p className="eyebrow">Case study · {study.kind}</p>
          <h1>{study.title}</h1>
          <p className="section-description">{study.summary}</p>
        </div>
      </section>

      <section className="section shell">
        <div className="case-layout">
          <aside className="card case-rail" aria-label="Project details">
            <dl>
              <div>
                <dt>Role</dt>
                <dd>{study.role}</dd>
              </div>
              <div>
                <dt>Timeline</dt>
                <dd>{study.timeline}</dd>
              </div>
              <div>
                <dt>Client</dt>
                <dd>{study.client}</dd>
              </div>
              <div>
                <dt>Stack</dt>
                <dd>{study.stack.join(", ")}</dd>
              </div>
            </dl>
            {study.liveUrl ? (
              <div className="rail-links">
                <a className="text-link" href={study.liveUrl} target="_blank" rel="noreferrer">
                  {study.liveLabel} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </aside>

          <div className="case-body">
            <section className="case-block">
              <p className="eyebrow">Context</p>
              <h2>The situation</h2>
              <p>{study.overview}</p>
              <p>{study.scenario}</p>
              <div className="shot-frame">
                <Image
                  src={study.imageUrl}
                  alt={`${study.title} product screenshot`}
                  width={1680}
                  height={945}
                  sizes="(max-width: 62rem) 100vw, 800px"
                  priority
                />
              </div>
            </section>

            <section className="case-block">
              <p className="eyebrow">Problem</p>
              <h2>What had to be solved</h2>
              <p>{study.problem}</p>
              <ul className="duo" role="list">
                <li className="card">
                  <span className="feature-label">Challenges</span>
                  <ul className="plain-list" role="list" style={{ marginTop: 0 }}>
                    {study.challenges.map((item) => (
                      <li key={item}>
                        <p style={{ marginTop: 0 }}>{item}</p>
                      </li>
                    ))}
                  </ul>
                </li>
                <li className="card">
                  <span className="feature-label">Architecture</span>
                  <ul className="plain-list" role="list" style={{ marginTop: 0 }}>
                    {study.architecture.map((item) => (
                      <li key={item}>
                        <p style={{ marginTop: 0 }}>{item}</p>
                      </li>
                    ))}
                  </ul>
                </li>
              </ul>
            </section>

            <section className="case-block">
              <p className="eyebrow">My scope</p>
              <h2>What I owned</h2>
              <ul className="check-list" role="list">
                {study.owned.map((item) => (
                  <li key={item}>
                    <Check size={17} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="case-block">
              <p className="eyebrow">Trade-offs</p>
              <h2>Decisions and their cost</h2>
              <ul className="check-list" role="list">
                {study.tradeoffs.map((item) => (
                  <li key={item}>
                    <Check size={17} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="case-block">
              <p className="eyebrow">Outcome</p>
              <h2>What shipped</h2>
              <ol className="steps" role="list" style={{ marginTop: "1rem" }}>
                {study.outcomes.map((item, index) => (
                  <li key={item}>
                    <span className="step-number" aria-hidden="true">
                      {index + 1}
                    </span>
                    <div>
                      <h3 style={{ fontWeight: 550, lineHeight: 1.5 }}>{item}</h3>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <nav className="pager" aria-label="Other case studies" style={{ marginTop: 0 }}>
              {others.map((item, index) => (
                <Link
                  key={item.slug}
                  className={`card${index === 1 ? " next" : ""}`}
                  href={`/projects/${item.slug}`}
                >
                  <small>{item.kind}</small>
                  <strong>{item.title}</strong>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>
    </Page>
  );
}
