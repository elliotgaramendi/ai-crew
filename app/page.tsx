import { SiteNavbar } from "@/components/layout";
import { CommandPaletteProvider } from "@/components/features/command";
import { ScrollProgress } from "@/components/features/scroll";
import { HeroSection } from "@/components/sections/hero-section";
import { createCommandGroups } from "@/lib/content/command-actions";
import { getContent } from "@/lib/content";

export default async function Home() {
  const content = getContent();
  const commandGroups = createCommandGroups(content);

  return (
    <CommandPaletteProvider groups={commandGroups}>
      <main className="min-h-dvh bg-background text-foreground">
        <ScrollProgress />
        <SiteNavbar
          commandHint={content.hero.commandHint}
          navigation={content.navigation}
          siteName={content.site.name}
        />
        <HeroSection hero={content.hero} stats={content.stats.items} />
        <div
          aria-hidden="true"
          className="h-[60dvh]"
          data-testid="scroll-smoke-space"
        />
      </main>
    </CommandPaletteProvider>
  );
}
