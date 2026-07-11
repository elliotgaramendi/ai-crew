import {
  BookOpen,
  FlaskConical,
  Hammer,
  RadioTower,
  Share2,
} from "lucide-react";

import { AppCard } from "@/components/cards";
import { AppSection, AppSectionHeader } from "@/components/layout";
import { IconFrame } from "@/components/visuals";
import type { SiteContent } from "@/lib/content";

type DnaSectionProps = {
  dna: SiteContent["dna"];
};

const principleIcons = [Hammer, BookOpen, FlaskConical, Share2, RadioTower];

export function DnaSection({ dna }: DnaSectionProps) {
  if (dna.principles.length === 0) {
    return null;
  }

  return (
    <AppSection
      ariaLabelledby={`${dna.id}-title`}
      className="bg-[linear-gradient(to_bottom,var(--background),color-mix(in_oklch,var(--surface)_70%,var(--background)))]"
      id={dna.id}
    >
      <div className="grid gap-10 md:grid-cols-[0.82fr_1.18fr] md:items-start md:gap-16">
        <div className="flex flex-col gap-8 md:sticky md:top-28 md:self-start">
          <AppSectionHeader
            description={dna.description}
            eyebrow={dna.eyebrow}
            title={dna.title}
            titleId={`${dna.id}-title`}
          />

          {dna.quote ? (
            <figure className="border-l-2 border-brand pl-5">
              <blockquote className="font-mono text-sm italic leading-7 text-muted-foreground md:text-base">
                “{dna.quote}”
              </blockquote>
            </figure>
          ) : null}
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] gap-4">
          {dna.principles.map((principle, index) => {
            const Icon = principleIcons[index % principleIcons.length];

            return (
              <AppCard
                as="article"
                className="group/dna min-h-72 overflow-hidden rounded-3xl p-6"
                key={principle.label}
                variant="interactive"
              >
                <div className="flex items-start justify-between gap-4">
                  <IconFrame
                    className="text-brand transition group-hover/dna:text-brand-2"
                    shape="circle"
                  >
                    <Icon aria-hidden="true" />
                  </IconFrame>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Principle {String(index + 1).padStart(2, "0")}
                  </p>
                </div>

                <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                  {principle.label}
                </h3>
                <p className="text-sm leading-6 text-muted-foreground md:text-base md:leading-7">
                  {principle.description}
                </p>

                <DnaMicroVisual variant={index % 3} />
              </AppCard>
            );
          })}
        </div>
      </div>
    </AppSection>
  );
}

function DnaMicroVisual({ variant }: { variant: number }) {
  if (variant === 1) {
    return (
      <svg
        aria-hidden="true"
        className="h-20 w-full text-brand opacity-70"
        fill="none"
        viewBox="0 0 260 80"
      >
        <path
          d="M20 48L86 28L132 50L194 24L240 42"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="2"
        />
        {[20, 86, 132, 194, 240].map((x, index) => (
          <circle
            cx={x}
            cy={[48, 28, 50, 24, 42][index]}
            fill="currentColor"
            key={x}
            r={index === 2 ? 6 : 5}
          />
        ))}
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <div
        aria-hidden="true"
        className="flex h-20 items-center justify-center"
      >
        <div className="relative size-20 rounded-full border border-dashed border-brand/55">
          <span className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand" />
          <span className="absolute inset-4 rounded-full border border-brand/25" />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-4 gap-5 opacity-70"
    >
      {Array.from({ length: 4 }, (_, index) => (
        <span
          className="size-8 rounded-lg border border-surface-border bg-surface-glass"
          key={index}
        />
      ))}
    </div>
  );
}
