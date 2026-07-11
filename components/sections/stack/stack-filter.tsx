"use client";

import { useMemo, useState } from "react";

import { AppCard } from "@/components/cards";
import { Badge } from "@/components/ui/badge";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Technology } from "@/lib/content";
import { cn } from "@/lib/utils";

import { TechnologyIcon } from "./technology-icon";

type StackFilterProps = {
  categories: string[];
  items: Technology[];
};

const allCategory = "All";

export function StackFilter({ categories, items }: StackFilterProps) {
  const [activeCategory, setActiveCategory] = useState(allCategory);

  const filterOptions = useMemo(
    () => [allCategory, ...categories.filter(Boolean)],
    [categories],
  );

  const visibleItems = useMemo(() => {
    if (activeCategory === allCategory) {
      return items;
    }

    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  return (
    <div className="flex flex-col gap-8">
      <div
        aria-label="Technology categories"
        className="flex flex-wrap gap-2"
        role="toolbar"
      >
        {filterOptions.map((category) => {
          const isActive = category === activeCategory;

          return (
            <button
              aria-pressed={isActive}
              className={cn(
                "inline-flex h-9 items-center rounded-full border border-surface-border bg-surface-glass px-4 text-sm font-medium text-muted-foreground shadow-ai-soft outline-none transition hover:border-brand/35 hover:bg-surface-highlight hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60",
                isActive &&
                  "border-brand/35 bg-brand/12 text-foreground shadow-[0_14px_44px_color-mix(in_oklch,var(--brand)_16%,transparent)]",
              )}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          );
        })}
      </div>

      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-3">
        {visibleItems.map((technology) => (
          <AppCard
            as="li"
            className="group/tech rounded-[1.5rem] transition duration-300 hover:-translate-y-1 hover:border-brand/35 hover:shadow-ai-glass"
            key={`${technology.category}-${technology.name}`}
            variant="glass"
          >
            <CardHeader className="gap-4">
              <TechnologyIcon
                icon={technology.icon}
                name={technology.name}
                className="transition group-hover/tech:text-brand-2"
              />
              <div className="flex flex-col gap-2">
                <CardTitle className="text-xl tracking-tight">
                  <h3>{technology.name}</h3>
                </CardTitle>
                <Badge
                  className="w-fit border-surface-border bg-background/45 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground"
                  variant="outline"
                >
                  {technology.category}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>{technology.description}</CardDescription>
            </CardContent>
          </AppCard>
        ))}
      </ul>
    </div>
  );
}
