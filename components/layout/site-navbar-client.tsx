"use client";

import { Command, Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type NavigationItem = {
  label: string;
  href: string;
};

type SiteNavbarClientProps = {
  siteName: string;
  navigation: NavigationItem[];
  commandHint?: string | null;
};

export function SiteNavbarClient({
  siteName,
  navigation,
  commandHint,
}: SiteNavbarClientProps) {
  const menuId = useId();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 8);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav
      aria-label="Primary"
      className="pointer-events-auto mx-auto w-full max-w-4xl"
    >
      <div
        className={cn(
          "rounded-full border border-surface-border bg-surface-glass px-3 py-2 shadow-ai-glass backdrop-blur-xl transition-[background,border-color,box-shadow] duration-300",
          isScrolled && "border-brand/25 bg-surface-elevated",
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <a
            className="group inline-flex items-center gap-2 rounded-full px-2 py-1.5 text-sm font-semibold tracking-tight text-foreground outline-none transition hover:text-brand focus-visible:ring-2 focus-visible:ring-ring/60"
            href="#hero"
            onClick={closeMenu}
          >
            <span className="size-2 rounded-full bg-brand shadow-[0_0_24px_var(--brand)] transition group-hover:scale-125" />
            {siteName}
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {navigation.map((item) => (
              <a
                className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground outline-none transition hover:bg-surface-highlight hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {commandHint ? (
              <Button
                aria-label={`${commandHint}. Command palette coming soon.`}
                className="hidden font-mono text-xs text-muted-foreground sm:inline-flex"
                disabled
                size="sm"
                type="button"
                variant="outline"
              >
                <Command aria-hidden="true" data-icon="inline-start" />
                <span>⌘ K</span>
              </Button>
            ) : null}

            <Button
              aria-controls={menuId}
              aria-expanded={isMenuOpen}
              aria-label={
                isMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="md:hidden"
              onClick={() => setIsMenuOpen((current) => !current)}
              size="icon"
              type="button"
              variant="ghost"
            >
              {isMenuOpen ? (
                <X aria-hidden="true" />
              ) : (
                <Menu aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>

        {isMenuOpen ? (
          <div className="md:hidden" id={menuId}>
            <Separator className="my-2" />
            <div className="grid gap-1 pb-1">
              {navigation.map((item) => (
                <a
                  className="rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground outline-none transition hover:bg-surface-highlight hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
                  href={item.href}
                  key={item.href}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </nav>
  );
}
