import { createElement, type ComponentPropsWithoutRef } from "react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type SurfaceCardProps = ComponentPropsWithoutRef<"div"> & {
  as?: "div" | "article" | "li";
  size?: "default" | "sm";
  variant?: "default" | "glass" | "interactive";
};

export function SurfaceCard({
  as,
  className,
  size = "default",
  variant = "default",
  ...props
}: SurfaceCardProps) {
  const classes = cn(
    "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl border border-surface-border bg-surface-elevated py-(--card-spacing) text-card-foreground shadow-ai-soft [--card-spacing:--spacing(4)] data-[size=sm]:[--card-spacing:--spacing(3)]",
    variant === "glass" && "bg-surface-glass shadow-ai-glass backdrop-blur-xl",
    variant === "interactive" &&
      "bg-surface-glass shadow-ai-soft transition duration-300 hover:-translate-y-1 hover:border-brand/35 hover:shadow-ai-glass",
    className,
  );

  if (!as) {
    return <Card className={classes} size={size} {...props} />;
  }

  const Component = as;

  return createElement(Component, {
    className: classes,
    "data-size": size,
    "data-slot": "card",
    ...props,
  });
}
