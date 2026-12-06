import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Element, ElementContent, Root, RootContent } from "hast";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { isExternal, newTabLabel, newTabProps } from "./links";
import { topics, type Topic } from "./topics";

export { topics, topicSlug, type Topic } from "./topics";

export type PostMeta = {
  slug: string;
  title: string;
  order: number;
  topic: Topic;
  description: string;
  updated: Date;
  readMinutes: number;
};

export type TocEntry = { id: string; number?: string; text: string };

export type Post = PostMeta & {
  html: string;
  toc: TocEntry[];
  prev?: PostMeta;
  next?: PostMeta;
};

const directory = path.join(process.cwd(), "content", "student-guide");
const wordsPerMinute = 200;

function textOf(node: RootContent | ElementContent | Root): string {
  if (node.type === "text") return node.value;
  if ("children" in node) return node.children.map((child) => textOf(child as ElementContent)).join("");
  return "";
}

function isElement(node: RootContent | ElementContent): node is Element {
  return node.type === "element";
}

function numberHeadings() {
  return (tree: Root) => {
    for (const node of tree.children) {
      if (!isElement(node) || node.tagName !== "h2") continue;
      const first = node.children[0];
      if (!first || first.type !== "text") continue;
      const match = first.value.match(/^(\d+)\.\s+/);
      if (!match) continue;
      first.value = first.value.slice(match[0].length);
      node.children.unshift({
        type: "element",
        tagName: "span",
        properties: { className: ["n"] },
        children: [{ type: "text", value: `${match[1]}.` }],
      });
    }
  };
}

function externalLinks() {
  const visit = (node: Root | Element) => {
    for (const child of node.children) {
      if (!isElement(child)) continue;
      const href = child.properties.href;
      if (child.tagName === "a" && typeof href === "string" && isExternal(href)) {
        child.properties.target = newTabProps.target;
        child.properties.rel = newTabProps.rel.split(" ");
        child.children.push({
          type: "element",
          tagName: "span",
          properties: { className: ["sr-only"] },
          children: [{ type: "text", value: ` (${newTabLabel})` }],
        });
      }
      visit(child);
    }
  };
  return () => visit;
}

function focusableCode() {
  const visit = (node: Root | Element) => {
    for (const child of node.children) {
      if (!isElement(child)) continue;
      if (child.tagName === "pre") child.properties.tabIndex = 0;
      visit(child);
    }
  };
  return () => visit;
}

function collectToc(toc: TocEntry[]) {
  return () => (tree: Root) => {
    for (const node of tree.children) {
      if (!isElement(node) || node.tagName !== "h2") continue;
      const id = String(node.properties.id ?? "");
      const [first, ...rest] = node.children;
      const numbered = first && isElement(first) && first.tagName === "span";
      toc.push({
        id,
        number: numbered ? textOf(first) : undefined,
        text: (numbered ? rest.map(textOf).join("") : node.children.map(textOf).join("")).trim(),
      });
    }
  };
}

function render(markdown: string) {
  const toc: TocEntry[] = [];
  const html = unified()
    .use(remarkParse)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(numberHeadings)
    .use(collectToc(toc))
    .use(externalLinks())
    .use(focusableCode())
    .use(rehypeStringify)
    .processSync(markdown)
    .toString();
  return { html, toc };
}

function countWords(markdown: string) {
  return markdown
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/[#*`>\\[\]_-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
}

type Parsed = { meta: PostMeta; body: string };

let cache: Parsed[] | undefined;

function load(): Parsed[] {
  if (cache) return cache;
  cache = fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(directory, file), "utf8"));
      const topic = data.topic as Topic;
      if (!topics.includes(topic)) throw new Error(`Unknown topic "${data.topic}" in ${file}`);
      const updated = new Date(String(data.updated));
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(data.updated)) || Number.isNaN(updated.getTime())) {
        throw new Error(`Missing or invalid "updated" date (YYYY-MM-DD) in ${file}`);
      }
      return {
        body: content,
        meta: {
          slug: file.replace(/\.md$/, ""),
          title: String(data.title),
          order: Number(data.order),
          topic,
          description: String(data.description),
          updated,
          readMinutes: Math.max(1, Math.round(countWords(content) / wordsPerMinute)),
        },
      };
    })
    .sort((a, b) => a.meta.order - b.meta.order);
  return cache;
}

export function getAllPosts(): PostMeta[] {
  return load().map((entry) => entry.meta);
}

const startHereSlugs = [
  "minimum-knowledge-to-crack-interviews",
  "how-to-search-and-apply-for-off-campus-jobs-and-internships",
  "what-to-do-to-get-shortlisted-for-interviews",
];

export function getStartHere(): PostMeta[] {
  const posts = getAllPosts();
  return startHereSlugs.flatMap((slug) => posts.filter((post) => post.slug === slug));
}

export function getPost(slug: string): Post | undefined {
  const all = load();
  const index = all.findIndex((entry) => entry.meta.slug === slug);
  if (index === -1) return undefined;
  const { meta, body } = all[index];
  return { ...meta, ...render(body), prev: all[index - 1]?.meta, next: all[index + 1]?.meta };
}

const neighbourTopic: Record<Topic, Topic> = {
  Interviews: "DSA",
  "Job search": "Interviews",
  DSA: "Interviews",
  "Competitive programming": "DSA",
  Backend: "Interviews",
};

export function getRelated(post: PostMeta, count = 3): PostMeta[] {
  const others = getAllPosts().filter((other) => other.slug !== post.slug);
  const sameTopic = others.filter((other) => other.topic === post.topic);
  const neighbours = others.filter((other) => other.topic === neighbourTopic[post.topic]);
  const rest = others.filter((other) => !sameTopic.includes(other) && !neighbours.includes(other));
  return [...sameTopic, ...neighbours, ...rest].slice(0, count);
}

export type SearchSection = { slug: string; title: string; id?: string; heading?: string; text: string };

export function getSearchSections(): SearchSection[] {
  return load().flatMap(({ meta, body }) => {
    const processor = unified().use(remarkParse).use(remarkRehype).use(rehypeSlug).use(numberHeadings);
    const tree = processor.runSync(processor.parse(body)) as Root;
    const sections: SearchSection[] = [{ slug: meta.slug, title: meta.title, text: "" }];
    for (const node of tree.children) {
      if (isElement(node) && node.tagName === "h2") {
        const [first, ...rest] = node.children;
        const numbered = first && isElement(first) && first.tagName === "span";
        sections.push({
          slug: meta.slug,
          title: meta.title,
          id: String(node.properties.id ?? ""),
          heading: (numbered ? rest.map(textOf).join("") : textOf(node)).trim(),
          text: "",
        });
        continue;
      }
      const text = textOf(node).replace(/\s+/g, " ").trim();
      if (text) sections[sections.length - 1].text += `${text} `;
    }
    return sections
      .map((section) => ({ ...section, text: section.text.trim() }))
      .filter((section) => section.text || section.heading);
  });
}
