import type { CSSProperties } from "react";
import { ExternalLink } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

import { CrewAvatar } from "@/components/sections/crew-avatar";
import { Badge } from "@/components/ui/badge";
import { SectionHeader, SectionShell } from "@/components/layout";
import { SurfaceCard } from "@/components/cards";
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
    <SectionShell
      ariaLabelledby={`${crew.id}-title`}
      className="bg-background"
      id={crew.id}
    >
      <SectionHeader
        description={crew.description}
        eyebrow={crew.eyebrow}
        title={crew.title}
        titleId={`${crew.id}-title`}
      />

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {crew.items.map((member) => {
          const style: MemberCardStyle = member.accent
            ? { "--member-accent": member.accent }
            : {};
          const visibleLinks = member.links.filter((link) => link.href);

          return (
            <SurfaceCard
              as="li"
              className="group/member relative overflow-hidden rounded-3xl p-4 transition duration-300 hover:-translate-y-1 hover:border-[color-mix(in_oklch,var(--member-accent,var(--brand))_48%,var(--surface-border))] hover:shadow-[0_28px_90px_color-mix(in_oklch,var(--member-accent,var(--brand))_22%,transparent)]"
              key={member.name}
              style={style}
              variant="glass"
            >
              <article className="flex h-full flex-col">
                <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover/member:opacity-100">
                  <div className="absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--member-accent,var(--brand)),transparent)]" />
                  <div className="absolute -top-24 left-1/2 size-52 -translate-x-1/2 rounded-full bg-[color-mix(in_oklch,var(--member-accent,var(--brand))_16%,transparent)] blur-3xl" />
                </div>

                <CrewAvatar
                  accent={member.accent}
                  alt={`${member.name} avatar`}
                  initials={member.initials}
                  src={member.avatar}
                />

                <div className="relative mt-5 flex flex-1 flex-col">
                  <p
                    className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: member.accent ?? undefined }}
                  >
                    {member.role}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {member.specialty}
                  </p>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
                    {member.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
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

                  <div className="mt-auto pt-6">
                    <div className="border-t border-surface-border pt-4">
                      {member.currentFocus ? (
                        <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                          Currently
                        </p>
                      ) : null}
                      {member.currentFocus ? (
                        <p className="mt-1 text-sm text-foreground">
                          {member.currentFocus}
                        </p>
                      ) : null}
                      {member.yearsExperience !== undefined ? (
                        <p className="mt-3 font-mono text-xs text-muted-foreground">
                          {member.yearsExperience}+ years experience
                        </p>
                      ) : null}
                    </div>

                    {visibleLinks.length > 0 ? (
                      <div className="mt-4 flex gap-2">
                        {visibleLinks.map((link) => {
                          const key = link.label.toLowerCase();
                          const Icon =
                            socialIcons[key as keyof typeof socialIcons] ??
                            ExternalLink;

                          return (
                            <a
                              aria-label={`${member.name} on ${link.label}`}
                              className={cn(
                                "flex size-9 items-center justify-center rounded-full border border-surface-border bg-surface-glass text-muted-foreground transition hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60",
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
                  </div>
                </div>
              </article>
            </SurfaceCard>
          );
        })}
      </ul>
    </SectionShell>
  );
}
