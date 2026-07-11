import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type AppIconFrameProps = ComponentPropsWithoutRef<"span"> & {
  size?: "sm" | "md" | "lg";
  shape?: "square" | "circle";
};

export function AppIconFrame({
  children,
  className,
  size = "md",
  shape = "square",
  ...props
}: AppIconFrameProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center border border-surface-border bg-surface-glass text-brand shadow-ai-soft backdrop-blur-xl",
        size === "sm" && "size-8 [&_svg]:size-4",
        size === "md" && "size-10 [&_svg]:size-5",
        size === "lg" && "size-12 [&_svg]:size-6",
        shape === "square" ? "rounded-xl" : "rounded-full",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
