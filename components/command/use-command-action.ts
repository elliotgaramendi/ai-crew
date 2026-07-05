"use client";

import { useCallback } from "react";

import type { CommandAction } from "@/types/command";

export function useCommandAction(onComplete: () => void) {
  return useCallback(
    (action: CommandAction) => {
      onComplete();

      if (!action.href.startsWith("#")) {
        if (action.external) {
          window.open(action.href, "_blank", "noopener,noreferrer");
          return;
        }

        window.location.href = action.href;
        return;
      }

      window.requestAnimationFrame(() => {
        const target = document.getElementById(action.href.slice(1));

        if (target) {
          const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches;

          target.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "start",
          });
          window.history.pushState(null, "", action.href);
          return;
        }

        window.location.hash = action.href;
      });
    },
    [onComplete],
  );
}
