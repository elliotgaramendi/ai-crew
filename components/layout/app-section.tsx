import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type AppSectionProps = ComponentPropsWithoutRef<"section"> & {
  containerClassName?: string;
  ariaLabelledby?: string;
};

export function AppSection({
  children,
  className,
  containerClassName,
  ariaLabelledby,
  ...props
}: AppSectionProps) {
  return (
    <section
      aria-labelledby={ariaLabelledby}
      className={cn("relative py-24 md:py-32", className)}
      {...props}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-7xl px-6 md:px-8",
          containerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
