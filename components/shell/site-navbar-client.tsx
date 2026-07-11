"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { ThemeToggle } from "@/components/features/theme";
import { Button } from "@/components/ui/button";
import { useCommandPalette } from "@/components/features/command";
import { cn } from "@/lib/utils";

type NavigationItem = {
  label: string;
  href: string;
  sectionId?: string;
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
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const visibleSectionsRef = useRef(new Map<string, number>());

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 8);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const sectionTargets = navigation
      .map((item) => ({
        href: item.href,
        id: item.sectionId ?? item.href.replace(/^#/, ""),
      }))
      .filter((item) => item.href.startsWith("#"));

    if (sectionTargets.length === 0) {
      return;
    }

    const updateFromVisibleSections = () => {
      const [mostVisibleHref] = [...visibleSectionsRef.current.entries()].sort(
        (first, second) => second[1] - first[1],
      )[0] ?? [null];

      setActiveHref(mostVisibleHref);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const target = sectionTargets.find(
            (section) => section.id === entry.target.id,
          );

          if (!target) {
            continue;
          }

          if (entry.isIntersecting) {
            visibleSectionsRef.current.set(target.href, entry.intersectionRatio);
          } else {
            visibleSectionsRef.current.delete(target.href);
          }
        }

        updateFromVisibleSections();
      },
      {
        rootMargin: "-24% 0px -58% 0px",
        threshold: [0.08, 0.2, 0.4, 0.6],
      },
    );

    for (const section of sectionTargets) {
      const element = document.getElementById(section.id);

      if (element) {
        observer.observe(element);
      }
    }

    if (window.location.hash) {
      const matchingItem = sectionTargets.find(
        (section) => section.href === window.location.hash,
      );

      if (matchingItem) {
        setActiveHref(matchingItem.href);
      }
    }

    return () => observer.disconnect();
  }, [navigation]);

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
              <NavbarLink
                isActive={activeHref === item.href}
                item={item}
                key={item.href}
                onNavigate={closeMenu}
              />
            ))}
          </div>
        </div>

        <div className="col-start-2 row-start-1 flex items-center justify-end gap-2 md:col-start-3">
          {commandHint ? (
            <Button
              aria-label="Open command palette"
              className="hidden font-mono text-xs text-muted-foreground md:inline-flex"
              onClick={openCommandPalette}
              size="sm"
              type="button"
              variant="outline"
            >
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

function NavbarLink({
  isActive,
  item,
  onNavigate,
}: {
  isActive: boolean;
  item: NavigationItem;
  onNavigate: () => void;
}) {
  return (
    <a
      aria-current={isActive ? "location" : undefined}
      className={cn(
        "rounded-xl border border-transparent px-3 py-2.5 text-sm font-medium text-muted-foreground outline-none transition hover:bg-surface-highlight hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 md:rounded-full md:py-1.5",
        isActive &&
          "border-brand/25 bg-surface-highlight text-foreground shadow-[0_10px_34px_color-mix(in_oklch,var(--brand)_14%,transparent)]",
      )}
      href={item.href}
      onClick={onNavigate}
    >
      {item.label}
    </a>
  );
}
