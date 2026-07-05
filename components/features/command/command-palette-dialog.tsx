"use client";

import { ArrowRight, ExternalLink } from "lucide-react";

import { CommandActionIcon } from "@/components/features/command/command-action-icon";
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
import type {
  CommandAction,
  CommandGroup as CommandGroupType,
} from "@/types/command";

type CommandPaletteDialogProps = {
  groups: CommandGroupType[];
  onOpenChange: (open: boolean) => void;
  onRunAction: (action: CommandAction) => void;
  open: boolean;
};

export function CommandPaletteDialog({
  groups,
  onOpenChange,
  onRunAction,
  open,
}: CommandPaletteDialogProps) {
  return (
    <CommandDialog
      className="border border-surface-border bg-surface-glass shadow-ai-glass backdrop-blur-xl sm:max-w-xl"
      description="Search sections, projects, research, and links."
      onOpenChange={onOpenChange}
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
                    onSelect={() => onRunAction(action)}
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
  );
}
