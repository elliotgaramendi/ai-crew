import { AppSection, AppSectionHeader } from "@/components/layout";
import type { SiteContent } from "@/lib/content";

import { StackFilter } from "./stack-filter";

type StackSectionProps = {
  technologies: SiteContent["technologies"];
};

export function StackSection({ technologies }: StackSectionProps) {
  if (technologies.items.length === 0) {
    return null;
  }

  return (
    <AppSection
      ariaLabelledby={`${technologies.id}-title`}
      className="bg-[linear-gradient(to_bottom,var(--background),color-mix(in_oklch,var(--surface)_74%,var(--background)))]"
      id={technologies.id}
    >
      <div className="flex flex-col gap-12">
        <AppSectionHeader
          description={technologies.description}
          eyebrow={technologies.eyebrow}
          title={technologies.title}
          titleId={`${technologies.id}-title`}
        />

        <StackFilter
          categories={technologies.categories}
          items={technologies.items}
        />
      </div>
    </AppSection>
  );
}
