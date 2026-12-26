import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { WorkCard } from "@/components/Lists";
import { Page } from "@/components/Page";
import { PlatformPreview } from "@/components/PlatformPreview";
import { luckyplans } from "@/data/luckyplans";
import { archive, caseStudies } from "@/data/work";

export const metadata: Metadata = {
  title: "Work",
  description:
    "LuckyPlans, where trading plans are proven before real money, plus client case studies across DeFi, trading and AI products.",
};

export default function ProjectsPage() {
  return (
    <Page active="work">
      <section className="page-hero">
        <div className="shell page-hero-inner">
          <p className="eyebrow">Work</p>
          <h1>Products I have built and shipped.</h1>
          <p className="section-description">
            My own product first, then client work across DeFi, trading and AI. Each case study
            covers the problem, what I owned, the trade-offs and the outcome.
          </p>
        </div>
      </section>

      <section className="section shell" aria-labelledby="flagship-title">
        <p className="eyebrow">Current product</p>
        <h2 id="flagship-title" className="section-title">
          {luckyplans.name}
        </h2>
        <div className="card flagship">
          <div>
            <p className="feature-label">
              {luckyplans.role} · {luckyplans.timeline}
            </p>
            <h3>{luckyplans.tagline}.</h3>
            <p>{luckyplans.summary}</p>
            <ul className="chips" role="list">
              {luckyplans.stack.map((item) => (
                <li className="chip" key={item}>
                  {item}
                </li>
              ))}
            </ul>
            <div className="actions">
              <Link className="button button-primary" href="/projects/luckyplans">
                Read the case study <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a className="button button-outline" href={luckyplans.url} target="_blank" rel="noreferrer">
                Visit luckyplans.xyz <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <PlatformPreview />
        </div>
      </section>

      <section className="band section" aria-labelledby="client-title">
        <div className="shell">
          <p className="eyebrow">Client work</p>
          <h2 id="client-title" className="section-title">
            Case studies.
          </h2>
          <ul className="work-grid" role="list">
            {caseStudies.map((study) => (
              <WorkCard key={study.slug} study={study} />
            ))}
          </ul>
        </div>
      </section>

      <section id="archive" className="section shell" aria-labelledby="archive-title">
        <p className="eyebrow">Archive</p>
        <h2 id="archive-title" className="section-title">
          Everything, by year.
        </h2>
        <div className="card table-wrap">
          <table className="data-table">
            <caption className="sr-only">Project archive</caption>
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">Project</th>
                <th scope="col">Role</th>
                <th scope="col">Stack</th>
                <th scope="col">Status</th>
                <th scope="col">Link</th>
              </tr>
            </thead>
            <tbody>
              {archive.map((row) => {
                const external = row.href.startsWith("http");
                return (
                  <tr key={row.title}>
                    <td className="tnum">{row.year}</td>
                    <td>
                      <strong>{row.title}</strong>
                      <br />
                      {row.kind}
                    </td>
                    <td>{row.role}</td>
                    <td>{row.stack.join(", ")}</td>
                    <td>{row.status}</td>
                    <td>
                      {external ? (
                        <a className="text-link" href={row.href} target="_blank" rel="noreferrer">
                          {row.linkLabel} <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      ) : (
                        <Link className="text-link" href={row.href}>
                          {row.linkLabel} <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </Page>
  );
}
