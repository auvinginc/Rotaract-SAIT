import type { Metadata } from "next";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rotaract Club of SAIT | Connect. Serve. Grow.",
  description:
    "Find community at SAIT through volunteering, student leadership, and fellowship with the Rotaract Club of SAIT in Calgary, Alberta.",
  openGraph: {
    title: "Rotaract Club of SAIT",
    description: "Connect, serve, and grow with a student-led service club in Calgary.",
    type: "website",
    locale: "en_CA",
  },
  icons: { icon: "/logos/rotaract-sait.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
