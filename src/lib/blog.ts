import type { ComponentType } from "react";
import type { RootContent } from "mdast";
import type { Section } from "@/components/on-this-page";
import type { AgentDoc } from "@/lib/agent-docs";
import GithubSlugger from "github-slugger";
import { toString } from "mdast-util-to-string";
import remarkGfm from "remark-gfm";
import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import remarkStringify from "remark-stringify";
import { unified } from "unified";
import durableAgentsSource from "@/content/blog/building-durable-agents.mdx" with { turbopackLoader: "../../scripts/blog/source-loader.cjs", turbopackAs: "*.js" };

type PostSource = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  author?: { name: string; role: string };
  source: string;
  load: () => Promise<{ default: ComponentType }>;
};

const sources: PostSource[] = [
  {
    slug: "building-durable-agents",
    title: "Building durable agents that survive crashes without booking twice",
    summary: "Build durable AI agents with checkpoints, replay, idempotent tool calls, and human approvals. Reproduce a worker crash and recover a booking with Python and SQLite.",
    date: "2026-11-26",
    author: { name: "Ayush Deshmukh", role: "Founder of Scrunity" },
    source: String(durableAgentsSource),
    load: () => import("@/content/blog/building-durable-agents.mdx"),
  },
];

const parser = unified().use(remarkParse).use(remarkMdx).use(remarkGfm);
const writer = unified().use(remarkStringify).use(remarkGfm);
const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" });

function preparePost({ source, ...post }: PostSource) {
  const tree = parser.parse(source);
  const slugger = new GithubSlugger();
  const sections: Section[] = [{ id: "hero", label: "Overview" }];
  const notes: string[] = [];

  function plainMarkdown(nodes: RootContent[], topLevel = false): RootContent[] {
    return nodes.flatMap((node): RootContent[] => {
      if (node.type === "heading") {
        const label = toString(node);
        const id = `post-${slugger.slug(toString(node, { includeImageAlt: false, includeHtml: false }))}`;
        if (topLevel && node.depth === 2) sections.push({ id, label });
      }

      if (node.type === "mdxJsxTextElement" || node.type === "mdxJsxFlowElement") {
        const attribute = (name: string) => {
          const prop = node.attributes.find((part) => part.type === "mdxJsxAttribute" && part.name === name);
          return prop?.type === "mdxJsxAttribute" && typeof prop.value === "string" ? prop.value : undefined;
        };
        if (node.name === "InlineAnnotation") {
          const label = attribute("label");
          const note = attribute("note");
          if (label && note) notes.push(`${label} — ${note}`);
          const href = attribute("href");
          if (href && node.type === "mdxJsxTextElement") {
            return [{ type: "link", url: href, children: plainMarkdown(node.children) as Extract<RootContent, { type: "link" }>["children"] }];
          }
        }
        const caption = attribute("agentText");
        if (caption) {
          const text = { type: "text", value: caption } as const;
          return node.type === "mdxJsxTextElement" ? [text] : [{ type: "paragraph", children: [text] }];
        }
        return plainMarkdown(node.children);
      }

      if (node.type === "mdxjsEsm" || node.type === "mdxTextExpression" || node.type === "mdxFlowExpression") return [];
      if ("children" in node) return [{ ...node, children: plainMarkdown(node.children) } as RootContent];
      return [node];
    });
  }

  const children = plainMarkdown(tree.children, true);
  const byline = post.author ? `\n\n${post.author.name}, ${post.author.role} · ${dateFormat.format(new Date(post.date))}` : "";
  const heading = `# ${post.title}${byline}\n\n> ${post.summary}\n`;
  const noteList = notes.length ? `\n## Notes\n\n${notes.map((note) => `- ${note}`).join("\n")}\n` : "";

  return {
    ...post,
    route: `/blog/${post.slug}`,
    dateLabel: dateFormat.format(new Date(post.date)),
    sections,
    markdown: `${heading}\n${writer.stringify({ ...tree, children })}${noteList}`.trimEnd(),
  };
}

export const blogPosts = sources.map(preparePost).sort((a, b) => b.date.localeCompare(a.date));
export const blogSections = Object.fromEntries(blogPosts.map(({ route, sections }) => [route, sections]));

export const blogTitle = "Blog · Scrunity Labs";
export const blogSummary = "Field notes on putting frontier AI to work.";

export const blogAgentDocs: AgentDoc[] = [
  {
    route: "/blog",
    title: blogTitle,
    summary: blogSummary,
    markdown: `# ${blogTitle}\n\n${blogSummary}\n\n## Field notes\n\n${blogPosts.map(({ route, title, summary }) => `- [${title}](${route}.md) — ${summary}`).join("\n")}\n\n## On the workbench\n\nThe page includes an interactive typewriter. Type to write on the sheet and press Enter to return the carriage.`,
  },
  ...blogPosts.map(({ route, title, summary, markdown }) => ({ route, title, summary, markdown })),
];
