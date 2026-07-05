"use client";

import { Command, Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";

import { ThemeToggle } from "@/components/features/theme";
import { Button } from "@/components/ui/button";
import { useCommandPalette } from "@/components/features/command";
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
  const { openCommandPalette } = useCommandPalette();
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

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.matchMedia("(min-width: 768px)").matches) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav
      aria-label="Primary"
      className="pointer-events-auto mx-auto w-full max-w-sm md:max-w-4xl"
    >
      <div
        className={cn(
          "grid grid-cols-[1fr_auto] items-center gap-x-2 rounded-2xl border border-surface-border bg-surface-glass px-3 py-2 shadow-ai-glass backdrop-blur-xl transition-[background,border-color,border-radius,box-shadow] duration-300 md:grid-cols-[auto_1fr_auto] md:rounded-full md:px-4",
          isScrolled && "border-brand/25 bg-surface-elevated",
        )}
      >
        <a
          className="group inline-flex min-h-9 items-center gap-2 rounded-full px-2 text-sm font-semibold tracking-tight text-foreground outline-none transition hover:text-brand focus-visible:ring-2 focus-visible:ring-ring/60"
          href="#hero"
          onClick={closeMenu}
        >
          <span className="size-2 rounded-full bg-brand shadow-[0_0_24px_var(--brand)] transition group-hover:scale-125" />
          {siteName}
        </a>

        <div
          className={cn(
            "col-span-2 grid overflow-hidden transition-[max-height,opacity,padding] duration-200 ease-out md:col-span-1 md:col-start-2 md:row-start-1 md:flex md:max-h-none md:justify-center md:overflow-visible md:p-0 md:opacity-100",
            isMenuOpen
              ? "max-h-80 pt-2 opacity-100"
              : "pointer-events-none max-h-0 opacity-0 md:pointer-events-auto",
          )}
          id={menuId}
        >
          <div className="flex flex-col gap-1 border-t border-surface-border pt-2 md:flex-row md:items-center md:border-0 md:p-0">
            {navigation.map((item) => (
              <a
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground outline-none transition hover:bg-surface-highlight hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 md:rounded-full md:py-1.5"
                href={item.href}
                key={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="col-start-2 row-start-1 flex items-center justify-end gap-2 md:col-start-3">
          {commandHint ? (
            <Button
              aria-label="Open command palette"
              className="hidden font-mono text-xs text-muted-foreground lg:inline-flex"
              onClick={openCommandPalette}
              size="sm"
              type="button"
              variant="outline"
            >
              <Command aria-hidden="true" data-icon="inline-start" />
              <span>⌘ K</span>
            </Button>
          ) : null}

          <ThemeToggle />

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
    </nav>
  );
}
