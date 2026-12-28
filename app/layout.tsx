import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "@fontsource-variable/bricolage-grotesque";
import "./globals.css";
import "./theme.css";
import SiteExtras from "@/components/extras/SiteExtras";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "NEYDRIX | Web, mobile and UI/UX studio", description: "A three-founder product studio.", icons: { icon: "/logo-mark.png" },
  metadataBase: new URL(SITE_URL),
  openGraph: { type: "website", siteName: "NEYDRIX", title: "NEYDRIX | Web, mobile and UI/UX studio", description: "A three-founder product studio.", images: ["/logo.png"] },
  twitter: { card: "summary" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

// Dark is the default. A saved "light" choice is applied before first paint, so there is no flash.
const themeScript = `var t;try{t=localStorage.getItem("theme")}catch(e){}document.documentElement.classList.toggle("dark",t!=="light")`;

export default async function Layout({ children }: { children: React.ReactNode }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return <html lang="en" className="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
    <head><script nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
    <body style={{ fontFamily: "'Bricolage Grotesque Variable', system-ui" }}>{children}<SiteExtras /></body>
  </html>;
}
