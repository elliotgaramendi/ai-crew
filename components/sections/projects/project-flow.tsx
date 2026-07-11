import { cn } from "@/lib/utils";

type ProjectFlowProps = {
  nodes: string[];
  type?: string;
  className?: string;
};

export function ProjectFlow({ nodes, type, className }: ProjectFlowProps) {
  const visibleNodes = nodes.length > 0 ? nodes : ["Input", "Process", "Output"];

  return (
    <div
      className={cn(
        "relative min-h-64 overflow-hidden rounded-[1.75rem] border border-surface-border bg-[linear-gradient(135deg,color-mix(in_oklch,var(--surface)_82%,transparent),color-mix(in_oklch,var(--brand)_10%,transparent))] p-4",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(color-mix(in_oklch,var(--foreground)_4%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_oklch,var(--foreground)_4%,transparent)_1px,transparent_1px)] bg-size-[28px_28px]" />
      <div className="absolute -right-10 -top-10 size-40 rounded-full bg-brand/15 blur-3xl" />
      <div className="absolute -bottom-12 left-8 size-32 rounded-full bg-brand-2/15 blur-3xl" />

      <div className="relative flex h-full min-h-56 flex-col justify-center gap-4">
        {type ? (
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-muted-foreground">
            {type}
          </p>
        ) : null}

        <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8.5rem),1fr))] gap-3">
          {visibleNodes.map((node, index) => (
            <li
              className="group/flow relative flex min-h-20 flex-col justify-between rounded-2xl border border-surface-border bg-background/70 p-3 shadow-ai-soft backdrop-blur-xl transition hover:border-brand/40 hover:bg-surface-highlight"
              key={`${node}-${index}`}
            >
              <span className="flex items-center justify-between gap-3">
                <span className="size-2 rounded-full bg-brand shadow-[0_0_16px_var(--brand)]" />
                <span className="font-mono text-[0.62rem] text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
              <span className="text-sm font-medium leading-5 text-foreground">
                {node}
              </span>
              {index < visibleNodes.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute -right-2 top-1/2 hidden h-px w-4 bg-brand/50 md:block"
                />
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
