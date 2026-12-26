import type { Metadata } from "next";
import { PostList } from "@/components/Lists";
import { Page } from "@/components/Page";
import { getPosts, groupByPart } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Building LuckyPlans: an engineer's account of two years of indexers, backtests, real-money losses, a reset, and the research platform that followed.",
};

export default async function BlogsPage() {
  const posts = await getPosts();
  const parts = groupByPart(posts);
  const minutes = posts.reduce((total, post) => total + post.readingMinutes, 0);

  return (
    <Page active="writing">
      <section className="page-hero">
        <div className="shell page-hero-inner">
          <p className="eyebrow">Writing · A series</p>
          <h1>Building LuckyPlans.</h1>
          <p className="section-description">
            An engineer&apos;s account of two years on one product: the leaderboard that started
            it, a backtest that looked too good, real money lost, a reset that deleted half the
            code, and the research platform that came after. Each chapter covers one decision and
            what it cost.
          </p>
          <div className="article-meta">
            <span>{posts.length} chapters</span>
            <span>{parts.length} parts</span>
            <span>About {minutes} minutes in total</span>
          </div>
        </div>
      </section>

      <section className="section-tight shell" style={{ paddingTop: "0.5rem" }}>
        {parts.map((part) => (
          <section key={part.part} aria-labelledby={`part-${part.part}`}>
            <div className="part-head">
              <h2 id={`part-${part.part}`}>
                <span>Part {part.part}</span>
                {part.title}
              </h2>
              <p>
                {part.period} · {part.posts.length} chapter{part.posts.length === 1 ? "" : "s"}
              </p>
            </div>
            <PostList posts={part.posts} />
          </section>
        ))}
      </section>
    </Page>
  );
}
