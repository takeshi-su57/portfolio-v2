import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/blog";
import type { CaseStudy } from "@/data/work";

export function PostList({ posts }: { posts: BlogPost[] }) {
  return (
    <ol className="card post-list" role="list">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link className="post-row" href={`/blogs/${post.slug}`}>
            <span className="post-number" aria-hidden="true">
              {String(post.chapter).padStart(2, "0")}
            </span>
            <div>
              <h3>{post.title}</h3>
              <p>{post.summary}</p>
            </div>
            <span className="post-meta">
              {post.period} · {post.readingMinutes} min
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

export function WorkCard({ study }: { study: CaseStudy }) {
  return (
    <li className="card work-card">
      <div className="work-shot">
        <Image
          src={study.imageUrl}
          alt={`${study.title} product screenshot`}
          fill
          sizes="(max-width: 47rem) 100vw, (max-width: 62rem) 50vw, 400px"
        />
      </div>
      <div className="work-body">
        <div className="work-kicker">
          <span>{study.kind}</span>
          <span className="tnum">{study.year}</span>
        </div>
        <h3>{study.title}</h3>
        <p>{study.summary}</p>
        <ul className="chips" role="list">
          {study.stack.map((item) => (
            <li className="chip" key={item}>
              {item}
            </li>
          ))}
        </ul>
        <Link className="text-link" href={`/projects/${study.slug}`}>
          Read the case study <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </li>
  );
}
