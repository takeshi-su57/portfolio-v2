import { ArrowLeft, ArrowRight, CalendarRange, Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Page } from "@/components/Page";
import { profile } from "@/data/site";
import { getPost, getPosts } from "@/lib/blog";
import { Markdown } from "@/lib/markdown";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    authors: [{ name: profile.fullName }],
    openGraph: { type: "article", title: post.title, description: post.summary },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const posts = await getPosts();
  const index = posts.findIndex((item) => item.slug === post.slug);
  const previous = index > 0 ? posts[index - 1] : undefined;
  const next = index < posts.length - 1 ? posts[index + 1] : undefined;
  const samePart = posts.filter((item) => item.part === post.part);

  return (
    <Page active="writing">
      <article>
        <header className="page-hero">
          <div className="shell page-hero-inner">
            <Link className="crumb" href="/blogs">
              <ArrowLeft size={15} aria-hidden="true" /> Building LuckyPlans
            </Link>
            <p className="eyebrow">
              Part {post.part} · {post.partTitle} · Chapter {post.chapter}
            </p>
            <h1 style={{ maxWidth: "24ch" }}>{post.title}</h1>
            <p className="section-description">{post.summary}</p>
            <div className="article-meta">
              <span>
                <CalendarRange size={15} aria-hidden="true" /> {post.period}
              </span>
              <span>
                <Clock size={15} aria-hidden="true" /> {post.readingMinutes} min read
              </span>
              <span>By {profile.fullName}</span>
            </div>
          </div>
        </header>

        <div className="section-tight shell article-layout">
          <div>
            <Markdown source={post.body} />
            <nav className="pager" aria-label="Chapter navigation">
              {previous ? (
                <Link className="card" href={`/blogs/${previous.slug}`}>
                  <small>
                    <ArrowLeft size={13} aria-hidden="true" /> Previous
                  </small>
                  <strong>{previous.title}</strong>
                </Link>
              ) : null}
              {next ? (
                <Link className="card next" href={`/blogs/${next.slug}`}>
                  <small>
                    Next <ArrowRight size={13} aria-hidden="true" />
                  </small>
                  <strong>{next.title}</strong>
                </Link>
              ) : null}
            </nav>
          </div>

          <aside className="article-aside" aria-label="Series navigation">
            <div className="card aside-card">
              <h2>
                Part {post.part} · {post.partTitle}
              </h2>
              <div className="aside-list">
                {samePart.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blogs/${item.slug}`}
                    aria-current={item.slug === post.slug ? "page" : undefined}
                  >
                    <span>{String(item.chapter).padStart(2, "0")}</span>
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
            <div className="card aside-card">
              <h2>About the product</h2>
              <p style={{ marginTop: "0.6rem", color: "var(--muted)", fontSize: "0.88rem", lineHeight: 1.55 }}>
                LuckyPlans is a research platform for perpetual-DEX trading that I design and build.
              </p>
              <Link className="text-link" href="/projects/luckyplans" style={{ marginTop: "0.7rem", fontSize: "0.88rem" }}>
                Read the case study <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </Page>
  );
}
