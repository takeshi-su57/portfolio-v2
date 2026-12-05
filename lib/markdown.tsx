import Link from "next/link";
import type { ReactNode } from "react";

/*
 * A small renderer for the markdown subset the blog uses: h2/h3, paragraphs,
 * bullet and numbered lists, blockquotes, pipe tables, and inline bold,
 * italic, code and links.
 */

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;
  let cursor = 0;
  let index = 0;

  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    if (start > cursor) {
      nodes.push(text.slice(cursor, start));
    }

    const token = match[0];
    const key = `${keyPrefix}-${index++}`;

    if (token.startsWith("**")) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("*")) {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    } else if (token.startsWith("`")) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>);
    } else {
      const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        const [, label, href] = link;
        nodes.push(
          href.startsWith("/") ? (
            <Link key={key} href={href}>
              {label}
            </Link>
          ) : (
            <a key={key} href={href} target="_blank" rel="noreferrer">
              {label}
            </a>
          ),
        );
      }
    }

    cursor = start + token.length;
  }

  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }

  return nodes;
}

function splitRow(line: string) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

const isBullet = (line: string) => /^[-*]\s+/.test(line);
const isNumbered = (line: string) => /^\d+\.\s+/.test(line);
const isQuote = (line: string) => line.startsWith(">");
const isTableRow = (line: string) => line.startsWith("|");
const isHeading = (line: string) => /^#{2,3}\s+/.test(line);

export function Markdown({ source }: { source: string }) {
  const lines = source.split(/\r?\n/).map((line) => line.trim());
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const key = `b${blocks.length}`;

    if (!line) {
      i += 1;
      continue;
    }

    if (isHeading(line)) {
      const level = line.startsWith("###") ? 3 : 2;
      const text = line.replace(/^#{2,3}\s+/, "");
      blocks.push(
        level === 2 ? (
          <h2 key={key}>{renderInline(text, key)}</h2>
        ) : (
          <h3 key={key}>{renderInline(text, key)}</h3>
        ),
      );
      i += 1;
      continue;
    }

    if (isBullet(line) || isNumbered(line)) {
      const ordered = isNumbered(line);
      const matches = ordered ? isNumbered : isBullet;
      const items: string[] = [];
      while (i < lines.length && lines[i] && matches(lines[i])) {
        items.push(lines[i].replace(/^([-*]|\d+\.)\s+/, ""));
        i += 1;
      }
      const children = items.map((item, itemIndex) => (
        <li key={`${key}-${itemIndex}`}>{renderInline(item, `${key}-${itemIndex}`)}</li>
      ));
      blocks.push(ordered ? <ol key={key}>{children}</ol> : <ul key={key}>{children}</ul>);
      continue;
    }

    if (isQuote(line)) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i] && isQuote(lines[i])) {
        quoteLines.push(lines[i].replace(/^>\s?/, ""));
        i += 1;
      }
      blocks.push(
        <blockquote key={key}>{renderInline(quoteLines.join(" "), key)}</blockquote>,
      );
      continue;
    }

    if (isTableRow(line)) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i] && isTableRow(lines[i])) {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      const [head, ...rest] = rows;
      const body = rest.filter((row) => !row.every((cell) => /^:?-{2,}:?$/.test(cell)));
      blocks.push(
        <div key={key} className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                {head.map((cell, cellIndex) => (
                  <th key={`${key}-h${cellIndex}`} scope="col">
                    {renderInline(cell, `${key}-h${cellIndex}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, rowIndex) => (
                <tr key={`${key}-r${rowIndex}`}>
                  {row.map((cell, cellIndex) => (
                    <td key={`${key}-r${rowIndex}-${cellIndex}`}>
                      {renderInline(cell, `${key}-r${rowIndex}-${cellIndex}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    const paragraph: string[] = [];
    while (
      i < lines.length &&
      lines[i] &&
      !isHeading(lines[i]) &&
      !isBullet(lines[i]) &&
      !isNumbered(lines[i]) &&
      !isQuote(lines[i]) &&
      !isTableRow(lines[i])
    ) {
      paragraph.push(lines[i]);
      i += 1;
    }
    blocks.push(<p key={key}>{renderInline(paragraph.join(" "), key)}</p>);
  }

  return <div className="prose">{blocks}</div>;
}
