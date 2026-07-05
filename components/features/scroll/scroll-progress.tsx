"use client";

import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll({ trackContentSize: true });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.2,
    skipInitialAnimation: true,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-[image:var(--progress-gradient)] shadow-[0_0_24px_color-mix(in_oklch,var(--brand)_42%,transparent)]"
      data-testid="scroll-progress"
      style={{ scaleX }}
    />
  );
}
