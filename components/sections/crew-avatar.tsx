"use client";

import Image from "next/image";
import { useState } from "react";

type CrewAvatarProps = {
  accent?: string | null;
  alt: string;
  initials: string;
  src?: string | null;
};

export function CrewAvatar({ accent, alt, initials, src }: CrewAvatarProps) {
  const [hasImageError, setHasImageError] = useState(false);
  const shouldShowImage = Boolean(src) && !hasImageError;

  return (
    <div className="relative -mt-(--card-spacing) aspect-[4/3] overflow-hidden border-b border-surface-border bg-[linear-gradient(135deg,color-mix(in_oklch,var(--member-accent,var(--brand))_22%,var(--surface)),var(--surface-elevated))]">
      {shouldShowImage ? (
        <Image
          alt={alt}
          className="size-full object-cover transition duration-500 group-hover/member:scale-[1.03]"
          height={520}
          onError={() => setHasImageError(true)}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          src={src ?? ""}
          width={640}
        />
      ) : (
        <div className="flex size-full items-center justify-center">
          <span
            aria-label={alt}
            className="flex size-24 items-center justify-center rounded-full border border-surface-border bg-background/80 font-mono text-2xl font-semibold shadow-ai-soft"
            role="img"
            style={{ color: accent ?? undefined }}
          >
            {initials}
          </span>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_45%,color-mix(in_oklch,var(--background)_55%,transparent))]" />
      <div className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-[linear-gradient(90deg,transparent,var(--member-accent,var(--brand)),transparent)]" />
    </div>
  );
}
