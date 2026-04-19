import type { Metadata } from "next";
import { Poppins, Nunito } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Portfolio | Mohamed Alrob3",
  description: "Welcome to Mohamed Alrob3's Portfolio. Full-Stack Web Developer specializing in Frontend and Backend development.",
  keywords: "Mohamed Alrob3, portfolio, full stack developer, web developer, frontend developer, backend developer, portfolio website",
  authors: [{ name: "Mohamed Alrob3" }],
  icons: {
    icon: "/assets/images/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${poppins.variable} ${nunito.variable}`}>
      <body className="font-poppins antialiased min-h-screen">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
