import { cn } from "@/lib/utils";

type ResearchMapProps = {
  threads: string[];
  className?: string;
};

export function ResearchMap({ threads, className }: ResearchMapProps) {
  const visibleThreads = threads.slice(0, 8);

  return (
    <div
      className={cn(
        "relative aspect-square min-h-72 w-full overflow-hidden rounded-[2rem] border border-surface-border bg-[radial-gradient(circle_at_center,color-mix(in_oklch,var(--brand)_16%,transparent),transparent_58%)] p-4",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full text-brand"
        fill="none"
        viewBox="0 0 420 420"
      >
        <circle
          cx="210"
          cy="210"
          r="150"
          stroke="currentColor"
          strokeDasharray="4 10"
          strokeOpacity="0.2"
        />
        <circle
          cx="210"
          cy="210"
          r="96"
          stroke="currentColor"
          strokeDasharray="3 9"
          strokeOpacity="0.16"
        />
        <circle cx="210" cy="210" fill="currentColor" r="5" />
        {visibleThreads.map((thread, index) => {
          const angle = (index / visibleThreads.length) * Math.PI * 2 - Math.PI / 2;
          const x = 210 + Math.cos(angle) * 150;
          const y = 210 + Math.sin(angle) * 150;

          return (
            <g key={thread}>
              <path
                d={`M210 210L${x} ${y}`}
                stroke="currentColor"
                strokeOpacity="0.18"
              />
              <circle
                cx={x}
                cy={y}
                fill="var(--background)"
                r="10"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx={x} cy={y} fill="currentColor" r="4" />
            </g>
          );
        })}
      </svg>

      <ul className="relative z-10 grid h-full grid-cols-2 place-content-between gap-2">
        {visibleThreads.map((thread, index) => (
          <li
            className={cn(
              "max-w-36 rounded-full border border-surface-border bg-background/70 px-3 py-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground shadow-ai-soft backdrop-blur-xl",
              index % 2 === 1 && "justify-self-end text-right",
            )}
            key={thread}
          >
            {thread}
          </li>
        ))}
      </ul>
    </div>
  );
}
