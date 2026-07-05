"use client";

import {
  ArrowRight,
  ExternalLink,
  FileText,
  Hash,
  LinkIcon,
  Search,
} from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import type { CommandAction, CommandGroup as CommandGroupType } from "@/types/command";

type CommandPaletteContextValue = {
  openCommandPalette: () => void;
};

type CommandPaletteProviderProps = {
  children: ReactNode;
  groups: CommandGroupType[];
};

const CommandPaletteContext =
  createContext<CommandPaletteContextValue | null>(null);

export function useCommandPalette() {
  return (
    useContext(CommandPaletteContext) ?? {
      openCommandPalette: () => undefined,
    }
  );
}

export function CommandPaletteProvider({
  children,
  groups,
}: CommandPaletteProviderProps) {
  const [open, setOpen] = useState(false);
  const openCommandPalette = useCallback(() => setOpen(true), []);
  const contextValue = useMemo(
    () => ({ openCommandPalette }),
    [openCommandPalette],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const runAction = useCallback((action: CommandAction) => {
    setOpen(false);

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
  }, []);

  return (
    <CommandPaletteContext.Provider value={contextValue}>
      {children}
      <CommandDialog
        className="border border-surface-border bg-surface-glass shadow-ai-glass backdrop-blur-xl sm:max-w-xl"
        description="Search sections, projects, research, and links."
        onOpenChange={setOpen}
        open={open}
        title="AI Crew command palette"
      >
        <Command label="AI Crew command palette" loop>
          <CommandInput placeholder="Search AI Crew..." />
          <CommandList className="max-h-[min(26rem,60dvh)]">
            <CommandEmpty>No command found.</CommandEmpty>
            {groups.map((group, index) => (
              <div key={group.heading}>
                {index > 0 ? <CommandSeparator /> : null}
                <CommandGroup heading={group.heading}>
                  {group.actions.map((action) => (
                    <CommandItem
                      key={action.id}
                      keywords={action.keywords}
                      onSelect={() => runAction(action)}
                      value={`${action.group} ${action.label} ${action.description ?? ""}`}
                    >
                      <CommandActionIcon action={action} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">
                          {action.label}
                        </span>
                        {action.description ? (
                          <span className="block truncate text-xs text-muted-foreground">
                            {action.description}
                          </span>
                        ) : null}
                      </span>
                      {action.external ? (
                        <ExternalLink
                          aria-hidden="true"
                          className="size-3.5 text-muted-foreground"
                        />
                      ) : (
                        <ArrowRight
                          aria-hidden="true"
                          className="size-3.5 text-muted-foreground opacity-0 transition group-data-selected/command-item:opacity-100"
                        />
                      )}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </div>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>
    </CommandPaletteContext.Provider>
  );
}

function CommandActionIcon({ action }: { action: CommandAction }) {
  const className = "size-4 text-brand";

  if (action.href.startsWith("#")) {
    return <Hash aria-hidden="true" className={className} />;
  }

  if (action.group === "Research") {
    return <FileText aria-hidden="true" className={className} />;
  }

  if (action.group === "Contact") {
    return <LinkIcon aria-hidden="true" className={className} />;
  }

  return <Search aria-hidden="true" className={className} />;
}
