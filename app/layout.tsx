import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import { getContent } from "@/lib/content";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fallbackMetadata = {
  title: "AI Crew",
  description: "AI Engineering Lab building intelligent systems.",
};

function getMetadataBase(url: string) {
  try {
    return new URL(url);
  } catch {
    return undefined;
  }
}

export function generateMetadata(): Metadata {
  try {
    const { seo, site } = getContent();
    const title = seo.title || fallbackMetadata.title;
    const description = seo.description || fallbackMetadata.description;
    const image = seo.image ?? undefined;

    return {
      metadataBase: getMetadataBase(site.url),
      applicationName: site.name,
      title,
      description,
      keywords: seo.keywords,
      alternates: {
        canonical: "/",
      },
      category: "technology",
      icons: {
        icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
        shortcut: "/icon.svg",
      },
      openGraph: {
        title,
        description,
        images: image
          ? [{ url: image, width: 1920, height: 1080, alt: `${site.name} — Intelligent Systems Lab` }]
          : undefined,
        locale: "en_US",
        siteName: site.name,
        type: "website",
        url: "/",
      },
      robots: {
        index: true,
        follow: true,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: image ? [image] : undefined,
      },
    };
  } catch {
    return fallbackMetadata;
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
