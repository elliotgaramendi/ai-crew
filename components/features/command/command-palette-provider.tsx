"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { CommandPaletteDialog } from "@/components/features/command/command-palette-dialog";
import { useCommandAction } from "@/components/features/command/use-command-action";
import type { CommandGroup } from "@/types/command";

type CommandPaletteContextValue = {
  openCommandPalette: () => void;
};

type CommandPaletteProviderProps = {
  children: ReactNode;
  groups: CommandGroup[];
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
  const closeCommandPalette = useCallback(() => setOpen(false), []);
  const openCommandPalette = useCallback(() => setOpen(true), []);
  const runAction = useCommandAction(closeCommandPalette);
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

  return (
    <CommandPaletteContext.Provider value={contextValue}>
      {children}
      <CommandPaletteDialog
        groups={groups}
        onOpenChange={setOpen}
        onRunAction={runAction}
        open={open}
      />
    </CommandPaletteContext.Provider>
  );
}
