import { ExternalLink } from "lucide-react";
import type { CSSProperties } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

import { AppCard } from "@/components/cards";
import { AppSection, AppSectionHeader } from "@/components/layout";
import { CrewAvatar } from "@/components/sections/crew-avatar";
import { Badge } from "@/components/ui/badge";
import {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { SiteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

type CrewSectionProps = {
  crew: SiteContent["crew"];
};

type MemberCardStyle = CSSProperties & {
  "--member-accent"?: string;
};

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedin,
};

export function CrewSection({ crew }: CrewSectionProps) {
  if (crew.items.length === 0) {
    return null;
  }

  return (
    <AppSection
      ariaLabelledby={`${crew.id}-title`}
      className="bg-background"
      id={crew.id}
    >
      <div className="flex flex-col gap-12">
        <AppSectionHeader
          description={crew.description}
          eyebrow={crew.eyebrow}
          title={crew.title}
          titleId={`${crew.id}-title`}
        />

        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-4">
          {crew.items.map((member) => {
            const style: MemberCardStyle = member.accent
              ? { "--member-accent": member.accent }
              : {};
            const visibleLinks = member.links.filter((link) => link.href);

            return (
              <AppCard
                as="li"
                className="group/member relative rounded-3xl p-0 transition duration-300 hover:-translate-y-1 hover:border-[color-mix(in_oklch,var(--member-accent,var(--brand))_52%,var(--surface-border))] hover:shadow-[0_28px_90px_color-mix(in_oklch,var(--member-accent,var(--brand))_22%,transparent)]"
                key={member.name}
                style={style}
                variant="glass"
              >
                <article className="flex h-full flex-col">
                  <CrewAvatar
                    accent={member.accent}
                    alt={`${member.name} avatar`}
                    initials={member.initials}
                    src={member.avatar}
                  />

                  <CardHeader className="gap-2 pt-5">
                    <CardDescription
                      className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em]"
                      style={{ color: member.accent ?? undefined }}
                    >
                      {member.role}
                    </CardDescription>
                    <CardTitle className="text-xl font-semibold tracking-tight text-foreground">
                      <h3>{member.name}</h3>
                    </CardTitle>
                    <CardDescription>{member.specialty}</CardDescription>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col gap-5">
                    <p className="text-sm leading-6 text-muted-foreground">
                      {member.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {member.tech.map((tech) => (
                        <Badge
                          className="border-surface-border bg-surface-glass font-mono text-[0.66rem] text-muted-foreground"
                          key={`${member.name}-${tech}`}
                          variant="outline"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter className="relative mt-auto flex-col items-stretch gap-4 overflow-hidden border-surface-border bg-surface-glass">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-5 -right-5 grid size-28 grid-cols-3 gap-2 opacity-50 transition duration-300 group-hover/member:opacity-80"
                    >
                      {Array.from({ length: 9 }, (_, index) => (
                        <span
                          className="size-1.5 rounded-full bg-[var(--member-accent,var(--brand))] shadow-[0_0_18px_color-mix(in_oklch,var(--member-accent,var(--brand))_70%,transparent)]"
                          key={index}
                        />
                      ))}
                    </div>

                    <div className="relative z-10 flex flex-col gap-1.5">
                      {member.currentFocus ? (
                        <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                          Currently
                        </p>
                      ) : null}
                      {member.currentFocus ? (
                        <p className="text-sm text-foreground">
                          {member.currentFocus}
                        </p>
                      ) : null}
                      {member.yearsExperience !== undefined ? (
                        <p className="font-mono text-xs text-muted-foreground">
                          {member.yearsExperience}+ years experience
                        </p>
                      ) : null}
                    </div>

                    {visibleLinks.length > 0 ? (
                      <div className="relative z-10 flex gap-2">
                        {visibleLinks.map((link) => {
                          const key = link.label.toLowerCase();
                          const Icon =
                            socialIcons[key as keyof typeof socialIcons] ??
                            ExternalLink;

                          return (
                            <a
                              aria-label={`${member.name} on ${link.label}`}
                              className={cn(
                                "flex size-9 items-center justify-center rounded-full border border-surface-border bg-background/45 text-muted-foreground transition hover:border-[color-mix(in_oklch,var(--member-accent,var(--brand))_45%,var(--surface-border))] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60",
                              )}
                              href={link.href ?? undefined}
                              key={`${member.name}-${link.label}`}
                              rel={
                                link.external ? "noopener noreferrer" : undefined
                              }
                              target={link.external ? "_blank" : undefined}
                            >
                              <Icon aria-hidden="true" className="size-4" />
                            </a>
                          );
                        })}
                      </div>
                    ) : null}
                  </CardFooter>
                </article>
              </AppCard>
            );
          })}
        </ul>
      </div>
    </AppSection>
  );
}
