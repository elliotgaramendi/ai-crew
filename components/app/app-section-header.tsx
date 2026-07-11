import type { HTMLAttributes } from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type AppSectionHeaderProps = HTMLAttributes<HTMLDivElement> & {
  eyebrow?: string | null;
  title: string;
  description?: string | null;
  align?: "start" | "center";
  titleAs?: "h2" | "h3";
  titleId?: string;
};

export function AppSectionHeader({
  eyebrow,
  title,
  description,
  align = "start",
  titleAs,
  titleId,
  className,
  ...props
}: AppSectionHeaderProps) {
  const Title = titleAs ?? "h2";

  return (
    <div
      className={cn(
        "flex max-w-3xl flex-col gap-5",
        align === "center" && "mx-auto text-center",
        className,
      )}
      {...props}
    >
      {eyebrow ? (
        <Badge
          variant="outline"
          className={cn(
            "w-fit font-mono uppercase tracking-[0.22em]",
            align === "center" && "self-center",
          )}
        >
          {eyebrow}
        </Badge>
      ) : null}
      <Title
        className="font-heading text-4xl font-semibold tracking-tight text-balance text-foreground md:text-6xl"
        id={titleId}
      >
        {title}
      </Title>
      {description ? (
        <p className="text-base leading-7 text-pretty text-muted-foreground md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
