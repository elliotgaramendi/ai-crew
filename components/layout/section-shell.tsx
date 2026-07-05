import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type SectionShellProps = ComponentPropsWithoutRef<"section"> & {
  containerClassName?: string;
  ariaLabelledby?: string;
};

export function SectionShell({
  children,
  className,
  containerClassName,
  ariaLabelledby,
  ...props
}: SectionShellProps) {
  return (
    <section
      aria-labelledby={ariaLabelledby}
      className={cn("relative overflow-hidden py-24 sm:py-32", className)}
      {...props}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-10",
          containerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
