// The llms.txt index of the site's Markdown pages (https://llmstxt.org).
import { llmsTxt } from "@/lib/agent-docs";
import { blogAgentDocs } from "@/lib/blog";

export function GET() {
  return new Response(llmsTxt(blogAgentDocs), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
