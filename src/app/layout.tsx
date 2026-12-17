import Navbar from "@/components/navbar";
import { AppToaster } from "@/components/app-toaster";
import { BackToTop } from "@/components/back-to-top";
import { CommandMenu } from "@/components/command-menu";
import { LanguageProvider } from "@/components/language-provider";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { ScrollProgress } from "@/components/scroll-progress";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mono",
});

const baseUrl = DATA.url.replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: DATA.name,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  openGraph: {
    title: `${DATA.name}`,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${DATA.name} — Portfólio`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${DATA.name}`,
    description: DATA.description,
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: DATA.name,
  url: baseUrl,
  image: `${baseUrl}${DATA.avatarUrl}`,
  email: `mailto:${DATA.contact.email}`,
  jobTitle: "Desenvolvedor Web & Mobile e Técnico em Informática",
  description: DATA.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "São Mateus",
    addressRegion: "ES",
    addressCountry: "BR",
  },
  sameAs: [
    DATA.contact.social.GitHub.url,
    DATA.contact.social.LinkedIn.url,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased text-foreground relative",
          geist.variable,
          geistMono.variable
        )}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="light">
          <LanguageProvider>
            <TooltipProvider delayDuration={0}>
              <ScrollProgress />
              <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-x-0 -top-40 -z-10 flex justify-center overflow-hidden blur-3xl"
              >
                <div className="h-85 w-170 rounded-full bg-linear-to-tr from-sky-500/15 via-indigo-500/15 to-emerald-500/15 dark:from-sky-500/20 dark:via-indigo-500/20 dark:to-emerald-500/15 opacity-80" />
              </div>
              <div className="pointer-events-none absolute inset-0 top-0 left-0 right-0 h-30 overflow-hidden z-0">
                <FlickeringGrid
                  className="h-full w-full"
                  squareSize={2}
                  gridGap={2}
                  style={{
                    maskImage: "linear-gradient(to bottom, black, transparent)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black, transparent)",
                  }}
                />
              </div>
              <div className="relative z-10 max-w-2xl mx-auto py-12 pb-24 sm:py-24 px-6">
                {children}
              </div>
              <Navbar />
              <BackToTop />
              <CommandMenu />
              <AppToaster />
            </TooltipProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
