import { Separator } from "@/components/ui/separator";
import type { SiteContent } from "@/lib/content";

type SiteFooterProps = {
  footer: SiteContent["footer"];
  site: SiteContent["site"];
};

export function SiteFooter({ footer, site }: SiteFooterProps) {
  return (
    <footer className="bg-background px-6 pb-10 md:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <Separator className="bg-surface-border" />
        <div className="grid gap-8 py-10 text-sm text-muted-foreground md:grid-cols-3 md:items-start">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-foreground">
              {footer.brand}
            </p>
            <p>{site.description}</p>
          </div>

          <div className="flex flex-col gap-2 md:text-center">
            {footer.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p>{site.location}</p>
          </div>

          <div className="flex flex-col gap-2 md:text-right">
            <p className="italic">{footer.credits}</p>
            <p>Made with love by {footer.brand}.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
