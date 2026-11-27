import { useId } from "react";
import "./durable-agent-diagram.css";

type Node = {
  x: number;
  y: number;
  width: number;
  height?: number;
  lines: string[];
  decision?: boolean;
};

type Edge = { path: string; label?: { x: number; y: number; lines: string[] } };

type Diagram = {
  title: string;
  height: number;
  nodes: Node[];
  edges: Edge[];
  lifelines?: number[];
  interruption?: { y: number; text: string };
};

const diagrams = {
  loop: {
    title: "The agent loop",
    height: 350,
    nodes: [
      { x: 110, y: 14, width: 180, lines: ["Call transcript", "and booking goal"] },
      { x: 110, y: 69, width: 180, lines: ["Run model turn"] },
      { x: 110, y: 124, width: 180, lines: ["Record and validate", "model output"] },
      { x: 110, y: 190, width: 180, height: 40, lines: ["Tool requested?"], decision: true },
      { x: 303, y: 186, width: 91, lines: ["Stop or", "hand off"] },
      { x: 25, y: 275, width: 124, lines: ["Return answer"] },
      { x: 186, y: 275, width: 178, lines: ["Execute tool and", "record receipt"] },
    ],
    edges: [
      { path: "M200 52V69" },
      { path: "M200 107V124" },
      { path: "M200 162V190" },
      { path: "M290 143H348V186", label: { x: 343, y: 115, lines: ["Invalid action", "or budget expired"] } },
      { path: "M160 230V253H87V275", label: { x: 120, y: 253, lines: ["No"] } },
      { path: "M240 230V253H275V275", label: { x: 257, y: 253, lines: ["Yes"] } },
      { path: "M275 313V332H10V88H110", label: { x: 91, y: 332, lines: ["Next model turn"] } },
    ],
  },
  retry: {
    title: "The booking commit gap",
    height: 400,
    nodes: [
      { x: 8, y: 13, width: 96, lines: ["Worker"] },
      { x: 145, y: 13, width: 110, lines: ["Workflow store"] },
      { x: 295, y: 13, width: 98, lines: ["Calendar"] },
    ],
    lifelines: [56, 200, 344],
    interruption: { y: 189, text: "Worker crashes before saving receipt" },
    edges: [
      { path: "M56 94H200", label: { x: 128, y: 78, lines: ["Save intent and key"] } },
      { path: "M56 136H344", label: { x: 200, y: 120, lines: ["Create booking with key"] } },
      { path: "M344 148H383V169H344", label: { x: 287, y: 167, lines: ["Commit booking"] } },
      { path: "M200 245H56", label: { x: 128, y: 229, lines: ["Load saved intent"] } },
      { path: "M56 289H344", label: { x: 200, y: 273, lines: ["Retry with the same key"] } },
      { path: "M344 333H56", label: { x: 200, y: 317, lines: ["Return existing booking ID"] } },
      { path: "M56 377H200", label: { x: 128, y: 361, lines: ["Save receipt"] } },
    ],
  },
  approval: {
    title: "The approval gate",
    height: 368,
    nodes: [
      { x: 110, y: 14, width: 180, lines: ["Persist booking proposal"] },
      { x: 110, y: 69, width: 180, lines: ["Queue for review"] },
      { x: 110, y: 124, width: 180, lines: ["Approval decision"], decision: true },
      { x: 110, y: 204, width: 180, lines: ["Slot still available?"], decision: true },
      { x: 303, y: 177, width: 91, lines: ["Close or", "hand off"] },
      { x: 22, y: 269, width: 131, lines: ["Propose new slot", "for review"] },
      { x: 112, y: 320, width: 176, lines: ["Book with saved action key"] },
    ],
    edges: [
      { path: "M200 52V69" },
      { path: "M200 107V124" },
      { path: "M200 162V204", label: { x: 237, y: 182, lines: ["Approved"] } },
      { path: "M290 143H348V177", label: { x: 343, y: 119, lines: ["Rejected", "or expired"] } },
      { path: "M110 223H65V269", label: { x: 64, y: 238, lines: ["No"] } },
      { path: "M22 288H9V33H110" },
      { path: "M200 242V320", label: { x: 218, y: 278, lines: ["Yes"] } },
    ],
  },
} satisfies Record<string, Diagram>;

function DiagramText({ x, y, lines, className }: {
  x: number;
  y: number;
  lines: string[];
  className: string;
}) {
  return (
    <text className={className} textAnchor="middle" dominantBaseline="central">
      {lines.map((line, index) => (
        <tspan key={line} x={x} y={y + (index - (lines.length - 1) / 2) * 15}>{line}</tspan>
      ))}
    </text>
  );
}

export function DurableAgentDiagram({ kind, agentText }: { kind: keyof typeof diagrams; agentText: string }) {
  const { title, height, nodes, edges, lifelines, interruption }: Diagram = diagrams[kind];
  const arrowId = useId();

  return (
    <figure data-blog-diagram>
      <figcaption className="eyebrow">{title}</figcaption>
      <svg viewBox={`0 0 400 ${height}`} role="img" aria-label={agentText}>
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0L8 4L0 8Z" className="diagram-arrowhead" />
          </marker>
        </defs>
        {lifelines?.map((x) => <path key={x} d={`M${x} 51V${height - 10}`} className="diagram-lifeline" />)}
        {edges.map(({ path }) => (
          <path key={path} d={path} className="diagram-edge" markerEnd={`url(#${arrowId})`} />
        ))}
        {nodes.map(({ x, y, width, height: nodeHeight = 38, lines, decision }) => (
          <g key={lines[0]}>
            <rect x={x} y={y} width={width} height={nodeHeight} rx={decision ? 12 : 6} className="diagram-node" data-decision={decision} />
            <DiagramText x={x + width / 2} y={y + nodeHeight / 2} lines={lines} className="diagram-node-text" />
          </g>
        ))}
        {edges.map(({ path, label }) => label && <DiagramText key={path} {...label} className="diagram-edge-text" />)}
        {interruption && (
          <g>
            <rect x="8" y={interruption.y} width="385" height="24" rx="4" className="diagram-interruption" />
            <DiagramText x={200} y={interruption.y + 12} lines={[interruption.text]} className="diagram-node-text" />
          </g>
        )}
      </svg>
    </figure>
  );
}
