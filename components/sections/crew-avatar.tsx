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
    <div className="relative flex aspect-[16/8.5] items-center justify-center overflow-hidden rounded-2xl border border-surface-border bg-[radial-gradient(circle_at_50%_45%,color-mix(in_oklch,var(--member-accent,var(--brand))_28%,transparent),transparent_36%),linear-gradient(135deg,var(--surface),var(--surface-elevated))]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,color-mix(in_oklch,var(--member-accent,var(--brand))_22%,transparent),transparent_28%)]" />
      <div className="absolute inset-5 rounded-2xl border border-surface-border/70" />

      {shouldShowImage ? (
        <Image
          alt={alt}
          className="relative size-20 rounded-full border border-surface-border object-cover shadow-ai-soft"
          height={160}
          onError={() => setHasImageError(true)}
          src={src ?? ""}
          width={160}
        />
      ) : (
        <span
          aria-label={alt}
          className="relative flex size-20 items-center justify-center rounded-full border border-surface-border bg-background/80 font-mono text-xl font-semibold shadow-ai-soft"
          role="img"
          style={{ color: accent ?? undefined }}
        >
          {initials}
        </span>
      )}
    </div>
  );
}
