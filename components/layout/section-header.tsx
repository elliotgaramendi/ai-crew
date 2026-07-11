import type { HTMLAttributes } from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionHeaderProps = HTMLAttributes<HTMLDivElement> & {
  eyebrow?: string | null;
  title: string;
  description?: string | null;
  align?: "start" | "center";
  titleAs?: "h2" | "h3";
  titleId?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "start",
  titleAs,
  titleId,
  className,
  ...props
}: SectionHeaderProps) {
  const Title = titleAs ?? "h2";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
      {...props}
    >
      {eyebrow ? (
        <Badge
          variant="outline"
          className="mb-5 font-mono uppercase tracking-[0.22em]"
        >
          {eyebrow}
        </Badge>
      ) : null}
      <Title
        className="font-heading text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl"
        id={titleId}
      >
        {title}
      </Title>
      {description ? (
        <p className="mt-5 text-base leading-7 text-pretty text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
