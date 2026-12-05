import fs from "node:fs/promises";
import path from "node:path";
import { cache } from "react";

export interface BlogPost {
  slug: string;
  title: string;
  part: number;
  partTitle: string;
  chapter: number;
  period: string;
  summary: string;
  body: string;
  readingMinutes: number;
}

export interface BlogPart {
  part: number;
  title: string;
  period: string;
  posts: BlogPost[];
}

const BLOG_DIR = path.join(process.cwd(), "content/blog");
const WORDS_PER_MINUTE = 220;

function parseFrontmatter(source: string): {
  data: Record<string, string>;
  body: string;
} {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, body: source };
  }

  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    const key = line.slice(0, separator).trim();
    const value = line
      .slice(separator + 1)
      .trim()
      .replace(/^"(.*)"$/, "$1");
    data[key] = value;
  }

  return { data, body: match[2].trim() };
}

function required(data: Record<string, string>, key: string, file: string) {
  const value = data[key];
  if (!value) {
    throw new Error(`Blog post ${file} is missing "${key}" in its frontmatter`);
  }
  return value;
}

export const getPosts = cache(async (): Promise<BlogPost[]> => {
  const fileNames = (await fs.readdir(BLOG_DIR))
    .filter((name) => name.endsWith(".md"))
    .sort();

  const posts = await Promise.all(
    fileNames.map(async (fileName) => {
      const source = await fs.readFile(path.join(BLOG_DIR, fileName), "utf8");
      const { data, body } = parseFrontmatter(source);
      const words = body.split(/\s+/).filter(Boolean).length;

      return {
        slug: fileName.replace(/^\d+-/, "").replace(/\.md$/, ""),
        title: required(data, "title", fileName),
        part: Number(required(data, "part", fileName)),
        partTitle: required(data, "partTitle", fileName),
        chapter: Number(required(data, "chapter", fileName)),
        period: required(data, "period", fileName),
        summary: required(data, "summary", fileName),
        body,
        readingMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
      } satisfies BlogPost;
    }),
  );

  return posts.sort((a, b) => a.chapter - b.chapter);
});

export async function getPost(slug: string) {
  return (await getPosts()).find((post) => post.slug === slug);
}

function yearsOf(period: string) {
  return period.match(/\d{4}/g) ?? [];
}

export function groupByPart(posts: BlogPost[]): BlogPart[] {
  const parts = new Map<number, BlogPart>();

  for (const post of posts) {
    const existing = parts.get(post.part);
    if (existing) {
      existing.posts.push(post);
    } else {
      parts.set(post.part, {
        part: post.part,
        title: post.partTitle,
        period: "",
        posts: [post],
      });
    }
  }

  return Array.from(parts.values()).map((part) => {
    const years = part.posts.flatMap((post) => yearsOf(post.period));
    const first = years.at(0);
    const last = years.at(-1);
    return {
      ...part,
      period: first && last ? (first === last ? first : `${first} – ${last}`) : "",
    };
  });
}
