import { ArrowRight, Cpu, FlaskConical, Network, Users } from "lucide-react";

import { HeroNeuralScene } from "@/components/sections/hero/hero-neural-scene";
import { buttonVariants } from "@/components/ui/button";
import type { SiteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

type HeroSectionProps = {
  hero: SiteContent["hero"];
  stats: SiteContent["stats"]["items"];
};

const statIcons = [Users, Cpu, FlaskConical, Network];

export function HeroSection({ hero, stats }: HeroSectionProps) {
  const actions = hero.actions.filter((action) => action.href);

  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex h-dvh max-h-dvh min-h-dvh overflow-hidden px-6 text-center"
      id={hero.id}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,color-mix(in_oklch,var(--brand)_18%,transparent),transparent_34%),radial-gradient(circle_at_20%_58%,color-mix(in_oklch,var(--brand-2)_15%,transparent),transparent_28%),radial-gradient(circle_at_78%_58%,color-mix(in_oklch,var(--brand-3)_13%,transparent),transparent_30%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-80"
      >
        <HeroNeuralScene />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,var(--background)_94%)]" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-center pb-5 pt-20">
        {hero.eyebrow ? (
          <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-surface-border bg-surface-glass px-3 py-2 font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-foreground shadow-ai-glass backdrop-blur-xl md:px-4 md:text-xs md:tracking-[0.22em]">
            <span className="size-2 rounded-full bg-brand shadow-[0_0_18px_var(--brand)]" />
            {hero.eyebrow}
          </p>
        ) : null}

        <h1
          className="mt-4 max-w-6xl text-balance bg-[linear-gradient(135deg,var(--foreground)_0%,var(--foreground)_40%,var(--brand)_62%,var(--brand-2)_78%,var(--brand-3)_100%)] bg-clip-text font-heading text-3xl font-semibold leading-[0.98] tracking-tight text-transparent drop-shadow-[0_18px_55px_color-mix(in_oklch,var(--brand)_16%,transparent)] md:mt-6 md:text-7xl md:leading-none"
          id="hero-title"
        >
          {hero.title}
        </h1>

        {hero.description ? (
          <p className="mt-4 max-w-3xl text-pretty text-sm leading-5 text-muted-foreground md:mt-6 md:text-lg md:leading-7">
            {hero.description}
          </p>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 md:mt-8 md:gap-3">
          {actions.map((action, index) => (
            <a
              className={cn(
                buttonVariants({
                  size: "lg",
                  variant: index === 0 ? "default" : "outline",
                }),
                index === 0
                  ? "h-9 rounded-full border-0 bg-[linear-gradient(135deg,var(--brand),var(--brand-2)_58%,var(--brand-3))] px-4 text-xs text-brand-foreground shadow-[0_18px_56px_color-mix(in_oklch,var(--brand)_28%,transparent)] hover:brightness-110 md:h-11 md:px-5 md:text-sm"
                  : "h-9 rounded-full border-surface-border bg-surface-glass px-4 text-xs text-foreground shadow-ai-glass backdrop-blur-xl hover:bg-surface-highlight md:h-11 md:px-5 md:text-sm",
              )}
              href={action.href ?? undefined}
              key={`${action.label}-${action.href}`}
            >
              {action.label}
              {index === 0 ? <ArrowRight aria-hidden="true" /> : null}
            </a>
          ))}

          {hero.commandHint ? (
            <span className="hidden h-11 items-center rounded-full border border-dashed border-surface-border bg-surface-glass px-4 font-mono text-xs text-muted-foreground shadow-ai-glass backdrop-blur-xl md:inline-flex">
              {hero.commandHint}
            </span>
          ) : null}
        </div>

        {stats.length > 0 ? (
          <dl className="relative mt-5 grid w-full max-w-5xl grid-cols-4 gap-px overflow-hidden rounded-2xl border border-surface-border bg-surface-border/70 p-px text-center shadow-[0_24px_90px_color-mix(in_oklch,var(--brand)_15%,transparent)] backdrop-blur-xl before:pointer-events-none before:absolute before:inset-x-10 before:top-0 before:h-px before:bg-[linear-gradient(90deg,transparent,var(--brand),var(--brand-2),transparent)] md:mt-14 md:rounded-3xl md:text-left">
            {stats.map((stat, index) => {
              const StatIcon = statIcons[index % statIcons.length];

              return (
                <div
                  className="group/stat relative flex min-h-12 flex-col items-center justify-center gap-0.5 bg-surface-glass px-1 py-1.5 transition-colors first:rounded-l-[calc(var(--radius-2xl)-1px)] last:rounded-r-[calc(var(--radius-2xl)-1px)] hover:bg-surface-highlight md:min-h-24 md:flex-row md:justify-start md:gap-3 md:px-4 md:py-4 md:first:rounded-l-[calc(var(--radius-3xl)-1px)] md:last:rounded-r-[calc(var(--radius-3xl)-1px)]"
                  key={`${stat.label}-${stat.value}`}
                >
                  <div className="hidden size-10 shrink-0 items-center justify-center rounded-full border border-surface-border bg-surface-elevated text-brand shadow-[inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] transition-colors group-hover/stat:text-brand-2 md:flex">
                    <StatIcon aria-hidden="true" className="size-4" />
                  </div>
                  <div>
                    <dt className="truncate font-mono text-[0.5rem] uppercase tracking-[0.08em] text-muted-foreground md:text-[0.68rem] md:tracking-[0.18em]">
                      <span className="block max-w-16 truncate md:max-w-none">
                        {stat.label}
                      </span>
                    </dt>
                    <dd className="bg-[linear-gradient(135deg,var(--foreground),var(--brand)_58%,var(--brand-2))] bg-clip-text text-base font-semibold tracking-tight text-transparent md:mt-1 md:text-2xl">
                      {stat.value}
                    </dd>
                  </div>
                </div>
              );
            })}
          </dl>
        ) : null}
      </div>
    </section>
  );
}
