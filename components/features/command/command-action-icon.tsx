import { FileText, Hash, LinkIcon, Search } from "lucide-react";

import type { CommandAction } from "@/types/command";

export function CommandActionIcon({ action }: { action: CommandAction }) {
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
