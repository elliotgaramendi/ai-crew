import type { StatItem } from "@/lib/content";
import { cn } from "@/lib/utils";

type AgentPipelineProps = {
  metrics?: StatItem[];
  className?: string;
};

const nodes = [
  { label: "User request", x: 52, y: 72 },
  { label: "Planner", x: 206, y: 72 },
  { label: "Retriever", x: 360, y: 72 },
  { label: "Memory", x: 206, y: 178 },
  { label: "Tool", x: 360, y: 178 },
  { label: "Evaluator", x: 206, y: 284 },
  { label: "Response", x: 52, y: 284 },
] as const;

const connections = [
  [0, 1],
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 5],
  [3, 5],
  [4, 5],
  [5, 6],
] as const;

export function AgentPipeline({ metrics = [], className }: AgentPipelineProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[2rem] border border-surface-border bg-[linear-gradient(135deg,var(--surface-glass),color-mix(in_oklch,var(--surface-elevated)_82%,transparent))] p-4 shadow-ai-glass backdrop-blur-xl",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(color-mix(in_oklch,var(--foreground)_5%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_oklch,var(--foreground)_5%,transparent)_1px,transparent_1px)] bg-size-[32px_32px]" />

      <div className="relative aspect-[1.12] min-h-72">
        <svg
          aria-hidden="true"
          className="absolute inset-0 size-full text-brand"
          fill="none"
          viewBox="0 0 420 340"
        >
          {connections.map(([from, to]) => {
            const start = nodes[from];
            const end = nodes[to];

            return (
              <path
                d={`M${start.x + 54} ${start.y} C${start.x + 100} ${start.y}, ${end.x - 46} ${end.y}, ${end.x} ${end.y}`}
                key={`${start.label}-${end.label}`}
                stroke="currentColor"
                strokeOpacity="0.48"
                strokeWidth="2"
              />
            );
          })}
        </svg>

        {nodes.map((node) => (
          <div
            className="absolute flex min-h-11 w-28 -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl border border-surface-border bg-background/85 px-3 py-2 font-mono text-xs text-foreground shadow-ai-soft backdrop-blur-xl"
            key={node.label}
            style={{ left: `${(node.x / 420) * 100}%`, top: `${(node.y / 340) * 100}%` }}
          >
            <span className="size-2 rounded-full bg-brand shadow-[0_0_16px_var(--brand)]" />
            <span className="truncate">{node.label}</span>
          </div>
        ))}
      </div>

      {metrics.length > 0 ? (
        <dl className="relative grid grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-2 border-t border-surface-border pt-4">
          {metrics.slice(0, 3).map((metric) => (
            <div
              className="rounded-2xl border border-surface-border bg-background/55 p-3"
              key={`${metric.label}-${metric.value}`}
            >
              <dt className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-muted-foreground">
                {metric.label}
              </dt>
              <dd className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
    </div>
  );
}
