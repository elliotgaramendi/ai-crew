import { SiteNavbarClient } from "@/components/layout/site-navbar-client";
import type { SiteContent } from "@/lib/content";

type SiteNavbarProps = {
  siteName: SiteContent["site"]["name"];
  navigation: SiteContent["navigation"];
  commandHint?: string | null;
};

export function SiteNavbar({
  siteName,
  navigation,
  commandHint,
}: SiteNavbarProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 md:px-6">
      <SiteNavbarClient
        commandHint={commandHint}
        navigation={navigation}
        siteName={siteName}
      />
    </header>
  );
}
