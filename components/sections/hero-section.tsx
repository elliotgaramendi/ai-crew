import { ArrowRight, Command, Cpu, FlaskConical, Network, Users } from "lucide-react";

import { HeroNeuralScene } from "@/components/three/hero-neural-scene";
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
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,color-mix(in_oklch,var(--brand)_16%,transparent),transparent_34%),radial-gradient(circle_at_20%_58%,color-mix(in_oklch,var(--brand-2)_14%,transparent),transparent_28%),radial-gradient(circle_at_78%_58%,color-mix(in_oklch,var(--brand-3)_12%,transparent),transparent_30%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-80"
      >
        <HeroNeuralScene />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,var(--background)_94%)]" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-center pt-20">
        {hero.eyebrow ? (
          <p className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface-glass px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground shadow-ai-glass backdrop-blur-xl">
            <span className="size-2 rounded-full bg-brand shadow-[0_0_18px_var(--brand)]" />
            {hero.eyebrow}
          </p>
        ) : null}

        <h1
          className="mt-6 max-w-6xl text-balance font-heading text-5xl font-semibold tracking-tight text-foreground sm:text-7xl lg:text-8xl"
          id="hero-title"
        >
          {hero.title}
        </h1>

        {hero.description ? (
          <p className="mt-6 max-w-3xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
            {hero.description}
          </p>
        ) : null}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {actions.map((action, index) => (
            <a
              className={cn(
                buttonVariants({
                  size: "lg",
                  variant: index === 0 ? "default" : "outline",
                }),
                "h-11 rounded-full px-5 text-sm",
              )}
              href={action.href ?? undefined}
              key={`${action.label}-${action.href}`}
            >
              {action.label}
              {index === 0 ? <ArrowRight aria-hidden="true" /> : null}
            </a>
          ))}

          {hero.commandHint ? (
            <span className="inline-flex h-11 items-center gap-2 rounded-full border border-dashed border-surface-border bg-surface-glass px-4 font-mono text-xs text-muted-foreground backdrop-blur-xl">
              <Command aria-hidden="true" className="size-3.5" />
              {hero.commandHint}
            </span>
          ) : null}
        </div>

        {stats.length > 0 ? (
          <dl className="mt-14 grid w-full max-w-5xl grid-cols-2 gap-2 rounded-3xl border border-surface-border bg-surface-glass p-3 text-left shadow-ai-glass backdrop-blur-xl sm:grid-cols-4">
            {stats.map((stat, index) => {
              const StatIcon = statIcons[index % statIcons.length];

              return (
                <div
                  className="flex min-h-24 items-center gap-3 rounded-2xl px-3 py-4 sm:px-4"
                  key={`${stat.label}-${stat.value}`}
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-surface-border bg-surface-elevated text-brand">
                    <StatIcon aria-hidden="true" className="size-4" />
                  </div>
                  <div>
                    <dt className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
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
