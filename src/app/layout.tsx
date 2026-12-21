import type { Metadata } from "next";
import { Barlow, Source_Sans_3, IBM_Plex_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Computer engineering, electrical design, and embedded hardware`,
    template: `%s | ${site.name}`,
  },
  description:
    "Jivan R Mainali, computer engineering graduate of McNeese State University. Schematics, embedded hardware, a 3D scanner, and Allen-Bradley labs.",
  keywords: [
    "Computer Engineer",
    "Electrical Design",
    "PCB Design",
    "Embedded Systems",
    "Instrumentation",
    "KiCad",
    "Arduino",
    "Controls Engineer",
    "McNeese State University",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    title: `${site.name} | Computer engineering, electrical design, and embedded hardware`,
    description: site.intro,
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sourceSans.variable} ${barlow.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="industrial-grid flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
