import type { MDXComponents } from "mdx/types";
import { InlineAnnotation } from "@/components/blog/inline-annotation";
import { DurableAgentDiagram } from "@/components/blog/durable-agent-diagram";

export function useMDXComponents(): MDXComponents {
  return {
    InlineAnnotation,
    DurableAgentDiagram,
    table: (props) => (
      <div data-blog-table role="region" aria-label="Comparison table" tabIndex={0}>
        <table {...props} />
      </div>
    ),
  };
}
