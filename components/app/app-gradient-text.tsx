import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

export function AppGradientText({
  className,
  ...props
}: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "bg-linear-to-r from-brand via-brand-2 to-brand-3 bg-clip-text text-transparent",
        className,
      )}
      {...props}
    />
  );
}
