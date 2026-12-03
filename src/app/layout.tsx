import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/data/site";
import { introSkipScript } from "@/lib/intro-script";
import "./globals.css";

// Fontes servidas pelo próprio site (sem depender do Google Fonts)
const manrope = localFont({
  variable: "--font-manrope",
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
});
const dmMono = localFont({
  variable: "--font-dm-mono",
  src: [
    { path: "../../node_modules/@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/dm-mono/files/dm-mono-latin-500-normal.woff2", weight: "500" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Estudante de Desenvolvimento Full Stack`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: ["Felipe Andrade", "desenvolvimento full stack", "estágio em TI", "Next.js", "TypeScript", "portfólio"],
  authors: [{ name: site.name, url: site.github }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    title: `${site.name} | Estudante de Desenvolvimento Full Stack`,
    description: site.description,
    siteName: site.name,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#070b14",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${dmMono.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introSkipScript }} />
        <noscript>
          <style>{`#intro{display:none}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
