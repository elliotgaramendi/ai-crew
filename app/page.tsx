import { SiteNavbar } from "@/components/layout";
import { CommandPaletteProvider } from "@/components/features/command";
import { ScrollProgress } from "@/components/features/scroll";
import { ContactSection } from "@/components/sections/contact/contact-section";
import { CrewSection } from "@/components/sections/crew-section";
import { DnaSection } from "@/components/sections/dna-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ResearchSection } from "@/components/sections/research-section";
import { StackSection } from "@/components/sections/stack/stack-section";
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
        <CrewSection crew={content.crew} />
        <DnaSection dna={content.dna} />
        <ResearchSection research={content.research} />
        <ProjectsSection projects={content.projects} />
        <StackSection technologies={content.technologies} />
        <ContactSection
          contact={content.contact}
          footer={content.footer}
          site={content.site}
        />
      </main>
    </CommandPaletteProvider>
  );
}
