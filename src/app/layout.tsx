import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "Mohamed Alrob3 — Full-Stack Developer & GDG On Campus Obour Leader",
  description:
    "Portfolio of Mohamed Alrob3 — Full-Stack Developer & Leader & Organizer at GDG On Campus Obour, crafting scalable web architectures and end-to-end digital products.",
  keywords:
    "Mohamed Alrob3, portfolio, full stack developer, GDG On Campus Obour, leader, organizer, next.js, react, typescript, node.js",
  authors: [{ name: "Mohamed Alrob3" }],
  icons: {
    icon: "/assets/images/web-icon.png?v=3",
    shortcut: "/assets/images/web-icon.png?v=3",
    apple: "/assets/images/web-icon.png?v=3",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Silkscreen:wght@400;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="font-sans antialiased min-h-screen bg-canvas text-ink selection:bg-accent selection:text-obsidian overflow-x-hidden"
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
