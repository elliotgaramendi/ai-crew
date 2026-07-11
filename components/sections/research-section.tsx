import { ArrowUpRight, FileText } from "lucide-react";

import { AppCard } from "@/components/cards";
import { AppSection, AppSectionHeader } from "@/components/layout";
import { Badge } from "@/components/ui/badge";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AgentPipeline, ResearchMap } from "@/components/visuals";
import type { SiteContent } from "@/lib/content";

type ResearchSectionProps = {
  research: SiteContent["research"];
};

export function ResearchSection({ research }: ResearchSectionProps) {
  if (research.threads.length === 0 && research.documents.length === 0) {
    return null;
  }

  return (
    <AppSection
      ariaLabelledby={`${research.id}-title`}
      className="bg-[linear-gradient(to_bottom,color-mix(in_oklch,var(--surface)_72%,var(--background)),var(--background))]"
      id={research.id}
    >
      <div className="flex flex-col gap-12">
        <AppSectionHeader
          description={research.description}
          eyebrow={research.eyebrow}
          title={research.title}
          titleId={`${research.id}-title`}
        />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,28rem),1fr))] gap-4">
          <AppCard className="rounded-[2rem] p-0" variant="glass">
            <CardHeader>
              <CardDescription className="font-mono uppercase tracking-[0.18em]">
                Research map · {research.threads.length} threads
              </CardDescription>
              <CardTitle className="text-2xl">Curiosity field</CardTitle>
            </CardHeader>
            <CardContent>
              <ResearchMap threads={research.threads} />
            </CardContent>
          </AppCard>

          <AppCard className="rounded-[2rem] p-0" variant="glass">
            <CardHeader>
              <CardDescription className="font-mono uppercase tracking-[0.18em]">
                Multi-agent pipeline · Reference architecture
              </CardDescription>
              <CardTitle className="text-2xl">Agent workflow</CardTitle>
            </CardHeader>
            <CardContent>
              <AgentPipeline metrics={research.metrics} />
            </CardContent>
          </AppCard>
        </div>

        {research.documents.length > 0 ? (
          <AppCard className="rounded-[2rem]" variant="interactive">
            <CardHeader className="gap-3">
              <Badge
                className="w-fit font-mono uppercase tracking-[0.18em]"
                variant="outline"
              >
                Lab notes
              </Badge>
              <CardTitle className="text-2xl">Open research documents</CardTitle>
              <CardDescription>
                Technical write-ups that document the work behind the systems.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] gap-3">
                {research.documents.map((document) => (
                  <li key={document.title}>
                    {document.href ? (
                      <a
                        className="group/link flex h-full items-start gap-3 rounded-2xl border border-surface-border bg-background/45 p-4 outline-none transition hover:border-brand/35 hover:bg-surface-highlight focus-visible:ring-2 focus-visible:ring-ring/60"
                        href={document.href}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        <FileText
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0 text-brand"
                        />
                        <span className="flex min-w-0 flex-1 flex-col gap-1">
                          <span className="text-sm font-medium leading-6 text-foreground">
                            {document.title}
                          </span>
                          <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-muted-foreground">
                            {document.type}
                          </span>
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 shrink-0 text-muted-foreground transition group-hover/link:text-brand"
                        />
                      </a>
                    ) : (
                      <div className="flex h-full items-start gap-3 rounded-2xl border border-surface-border bg-background/45 p-4">
                        <FileText
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0 text-brand"
                        />
                        <span className="text-sm font-medium leading-6 text-foreground">
                          {document.title}
                        </span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </CardContent>
          </AppCard>
        ) : null}
      </div>
    </AppSection>
  );
}
