import { ArrowUpRight, CheckCircle2 } from "lucide-react";

import { AppCard } from "@/components/cards";
import { AppSection, AppSectionHeader } from "@/components/layout";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProjectFlow } from "@/components/visuals";
import type { SiteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

type ProjectsSectionProps = {
  projects: SiteContent["projects"];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  if (projects.items.length === 0) {
    return null;
  }

  return (
    <AppSection
      ariaLabelledby={`${projects.id}-title`}
      className="bg-background"
      id={projects.id}
    >
      <div className="flex flex-col gap-12">
        <AppSectionHeader
          description={projects.description}
          eyebrow={projects.eyebrow}
          title={projects.title}
          titleId={`${projects.id}-title`}
        />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,34rem),1fr))] gap-4">
          {projects.items.map((project, index) => {
            const cta = project.primaryCta?.href ? project.primaryCta : null;
            const diagramNodes =
              project.diagram?.nodes.length
                ? project.diagram.nodes
                : project.architectureFlow;

            return (
              <AppCard
                as="article"
                className="group/project rounded-[2rem] p-0 transition duration-300 hover:-translate-y-1 hover:border-brand/35 hover:shadow-ai-glass"
                key={project.title}
                variant="glass"
              >
                <CardHeader className="gap-4">
                  <div className="flex items-start justify-between gap-4">
                    <Badge
                      className="w-fit font-mono uppercase tracking-[0.18em]"
                      variant="outline"
                    >
                      {project.category}
                    </Badge>
                    <span className="font-mono text-xs text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <CardTitle className="text-3xl tracking-tight">
                    <h3>{project.title}</h3>
                  </CardTitle>
                  <CardDescription>{project.outcome}</CardDescription>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col gap-6">
                  <ProjectFlow
                    nodes={diagramNodes}
                    type={project.diagram?.type}
                  />

                  <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-3">
                    <ProjectBrief label="Problem" value={project.problem} />
                    <ProjectBrief label="Solution" value={project.solution} />
                  </div>

                  {project.technologies.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((technology) => (
                        <Badge
                          className="border-surface-border bg-background/45 font-mono text-[0.66rem] text-muted-foreground"
                          key={`${project.title}-${technology}`}
                          variant="outline"
                        >
                          {technology}
                        </Badge>
                      ))}
                    </div>
                  ) : null}
                </CardContent>

                <CardFooter className="grid gap-4 bg-surface-glass md:grid-cols-[1fr_auto]">
                  <div className="flex items-start gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-surface-border bg-background/55 text-brand">
                      <CheckCircle2 aria-hidden="true" className="size-4" />
                    </span>
                    <div>
                      <p className="bg-[linear-gradient(135deg,var(--foreground),var(--brand)_64%,var(--brand-2))] bg-clip-text text-2xl font-semibold tracking-tight text-transparent">
                        {project.metric.value}
                      </p>
                      <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-muted-foreground">
                        {project.metric.label}
                      </p>
                    </div>
                  </div>

                  {cta ? (
                    <a
                      className={cn(
                        buttonVariants({ size: "sm", variant: "outline" }),
                        "h-auto min-h-8 whitespace-normal rounded-full border-surface-border bg-background/45 text-left shadow-ai-soft hover:bg-surface-highlight",
                      )}
                      href={cta.href ?? undefined}
                      rel={cta.external ? "noopener noreferrer" : undefined}
                      target={cta.external ? "_blank" : undefined}
                    >
                      {cta.label}
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : null}
                </CardFooter>
              </AppCard>
            );
          })}
        </div>
      </div>
    </AppSection>
  );
}

function ProjectBrief({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-surface-border bg-background/45 p-4">
      <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </p>
      <p className="text-sm leading-6 text-foreground">{value}</p>
    </div>
  );
}
