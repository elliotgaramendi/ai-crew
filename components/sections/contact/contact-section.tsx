import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

import { AppSection } from "@/components/app";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import type { SiteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

type ContactSectionProps = {
  contact: SiteContent["contact"];
};

const contactIcons = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: Mail,
  mail: Mail,
};

export function ContactSection({ contact }: ContactSectionProps) {
  const visibleLinks = contact.links.filter((link) => link.href);

  return (
    <AppSection
      ariaLabelledby={`${contact.id}-title`}
      className="bg-[radial-gradient(circle_at_50%_34%,color-mix(in_oklch,var(--brand)_18%,transparent),transparent_34%),linear-gradient(to_bottom,color-mix(in_oklch,var(--surface)_76%,var(--background)),var(--background))] pb-12 md:pb-16"
      id={contact.id}
    >
      <div className="relative flex min-h-[70dvh] flex-col items-center justify-center gap-14 text-center">
        <ContactParticles />

        <div className="relative z-10 flex max-w-4xl flex-col items-center gap-6">
          {contact.eyebrow ? (
            <Badge
              className="font-mono uppercase tracking-[0.22em]"
              variant="outline"
            >
              <span className="size-1.5 rounded-full bg-brand" />
              {contact.eyebrow}
            </Badge>
          ) : null}

          <h2
            className="max-w-3xl bg-[linear-gradient(135deg,var(--foreground),var(--brand)_58%,var(--brand-2))] bg-clip-text font-heading text-4xl font-semibold tracking-tight text-transparent md:text-7xl"
            id={`${contact.id}-title`}
          >
            {contact.title}
          </h2>

          {contact.description ? (
            <p className="max-w-2xl text-base leading-7 text-muted-foreground md:text-xl">
              {contact.description}
            </p>
          ) : null}

          {visibleLinks.length > 0 ? (
            <div className="flex flex-wrap justify-center gap-3">
              {visibleLinks.map((link) => (
                <ContactLink key={link.label} link={link} />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </AppSection>
  );
}

function ContactLink({
  link,
}: {
  link: SiteContent["contact"]["links"][number];
}) {
  const Icon =
    contactIcons[link.label.toLowerCase() as keyof typeof contactIcons] ?? Mail;

  return (
    <a
      className={cn(
        buttonVariants({ size: "lg", variant: "outline" }),
        "h-11 rounded-full border-surface-border bg-surface-glass px-5 shadow-ai-glass backdrop-blur-xl hover:border-brand/35 hover:bg-surface-highlight",
      )}
      href={link.href ?? undefined}
      rel={link.external ? "noopener noreferrer" : undefined}
      target={link.external ? "_blank" : undefined}
    >
      <Icon aria-hidden="true" className="size-4" />
      {link.label}
      {link.external ? <ArrowUpRight aria-hidden="true" /> : null}
    </a>
  );
}

function ContactParticles() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full text-muted-foreground"
      fill="none"
      viewBox="0 0 100 100"
    >
      {Array.from({ length: 22 }, (_, index) => (
        <circle
          cx={(index * 37) % 100}
          cy={12 + ((index * 53) % 78)}
          fill="currentColor"
          key={index}
          opacity={0.22 + (index % 4) * 0.08}
          r="0.18"
        />
      ))}
    </svg>
  );
}
