import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Fira_Code } from "next/font/google";
import { LanguageProvider } from "@/content/LanguageProvider";
import { Starfield } from "@/components/ui/Starfield";
import { profile } from "@/data/profile";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const firaCode = Fira_Code({ variable: "--font-fira-code", subsets: ["latin"] });

const description =
  "Full stack developer and Software Engineering student at UTFPR, building with TypeScript, React and NestJS — from the database to the screen.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.siteName} — Full Stack Developer`, template: `%s · ${profile.siteName}` },
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.siteName,
    title: `${profile.siteName} — ${profile.name}, Full Stack Developer`,
    description,
    locale: "en_US",
    alternateLocale: "pt_BR",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`dark ${geist.variable} ${firaCode.variable} antialiased`} data-theme="dark">
      <body>
        <LanguageProvider>
          <Starfield />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
