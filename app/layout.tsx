import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { ChatHeadAd } from "@/components/ChatHeadAd";
import { ConfirmationRecovery } from "@/components/ConfirmationRecovery";
import { VibeLinkRepair } from "@/components/VibeLinkRepair";
import { site } from "@/lib/site";
import "./globals.css";
import "./platform.css";
import "./repair.css";
import "./checkout-fix.css";
import "./wallet-fix.css";
import "./lab-arcade.css";
import "./member-experience.css";
import "./lab-progress.css";
import "./chat-head-ad.css";

const display = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600", "700"], display: "swap" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Jade Doiaz | Intimacy, Studied", template: "%s | Jade Doiaz" },
  description: site.description,
  keywords: [...site.keywords],
  authors: [{ name: "Jade Doiaz", url: site.url }], creator: "Jade Doiaz", publisher: "Jade Doiaz",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: site.url, siteName: site.name, title: "Jade Doiaz | Intimacy, Studied", description: site.description, locale: "en_US" },
  twitter: { card: "summary_large_image", title: "Jade Doiaz | Intimacy, Studied", description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" }
};
export const viewport: Viewport = { colorScheme: "dark", themeColor: "#090908", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <head><style>{`vercel-live-feedback { display: none !important; }`}</style></head>
      <body><Suspense fallback={null}><ConfirmationRecovery /></Suspense><VibeLinkRepair /><ChatHeadAd />{children}</body>
    </html>
  );
}
