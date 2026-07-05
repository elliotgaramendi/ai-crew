import { SiteNavbar } from "@/components/layout";
import { CommandPaletteProvider } from "@/components/features/command";
import { ScrollProgress } from "@/components/features/scroll";
import { Button } from "@/components/ui/button";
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
        <section
          className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col items-center justify-center px-6 text-center"
          id="hero"
        >
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground">
            IAgent Crew
          </p>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl">
            AI engineering lab foundation.
          </h1>
          <Button className="mt-6">Start Building</Button>
        </section>
        <div aria-hidden="true" className="h-[60dvh]" data-testid="scroll-smoke-space" />
      </main>
    </CommandPaletteProvider>
  );
}
