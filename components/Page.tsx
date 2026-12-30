import { ArrowUpRight, FileText, Mail } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ContactButton, ContactDialog } from "@/components/Contact";
import { HeaderWorld } from "@/components/HeaderWorld";
import { BrandMark, GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Scene } from "@/components/Scene";
import { Tilt } from "@/components/Tilt";
import { luckyplans } from "@/data/luckyplans";
import { profile } from "@/data/site";

export type NavKey = "home" | "work" | "luckyplans" | "writing";

const navItems: { key: NavKey; label: string; href: string }[] = [
  { key: "luckyplans", label: "LuckyPlans", href: "/projects/luckyplans" },
  { key: "work", label: "Work", href: "/projects" },
  { key: "writing", label: "Writing", href: "/blogs" },
];

function SiteHeader({ active }: { active: NavKey }) {
  return (
    <HeaderWorld>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <nav className="shell nav" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label={`${profile.fullName}, home`}>
          <BrandMark className="brand-mark" />
          {profile.fullName}
        </Link>
        <div className="nav-sections">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={active === item.key ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/#experience">Experience</Link>
        </div>
        <ContactButton className="button button-outline nav-cta">Get in touch</ContactButton>
      </nav>
    </HeaderWorld>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer fire fire-canvas" data-world="fire" id="contact">
      <Scene layout="embers" />
      <div className="shell">
        <div className="footer-cta">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Have a system that needs to go live?</h2>
            <p>
              I take on a small number of contract engagements alongside LuckyPlans: Web3 products,
              data and indexing pipelines, agent tooling, and full-stack delivery from scope to
              production.
            </p>
          </div>
          <div className="actions">
            <ContactButton className="button button-primary">
              Send a message <Mail size={16} aria-hidden="true" />
            </ContactButton>
            <a className="button button-outline" href={profile.resumePath} target="_blank" rel="noreferrer">
              Resume <FileText size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer-content">
          <span>
            &copy; {new Date().getFullYear()} {profile.fullName}
          </span>
          <nav aria-label="Footer navigation">
            <Link href="/projects">Work</Link>
            <Link href="/blogs">Writing</Link>
            <a href={luckyplans.url} target="_blank" rel="noreferrer">
              LuckyPlans <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={profile.socials.github} target="_blank" rel="noreferrer">
              <GitHubIcon size={15} /> GitHub
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">
              <LinkedInIcon size={14} /> LinkedIn
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export function Page({ active, children }: { active: NavKey; children: ReactNode }) {
  return (
    <>
      <SiteHeader active={active} />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
      <ContactDialog />
      <Tilt />
    </>
  );
}
