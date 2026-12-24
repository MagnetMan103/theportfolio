import "~/styles/globals.css";
import { Archivo } from "next/font/google";
import { type Metadata } from "next";
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata: Metadata = {
    title: "Alan Munschy",
    description: "Alan Munschy is co-founder and CTO of Rootline Robotics, building robots to help with the back-breaking work in agriculture.",
    // The version query makes browsers drop a cached older icon.
    icons: [
        { rel: "icon", url: "/favicon.ico?v=3", sizes: "48x48" },
        { rel: "icon", type: "image/svg+xml", url: "/favicon_io/icon.svg?v=3" },
        { rel: "icon", type: "image/png", sizes: "32x32", url: "/favicon_io/favicon-32x32.png?v=3" },
        { rel: "icon", type: "image/png", sizes: "16x16", url: "/favicon_io/favicon-16x16.png?v=3" },
        { rel: "apple-touch-icon", url: "/favicon_io/apple-touch-icon.png?v=3" },
        { rel: "manifest", url: "/favicon_io/site.webmanifest?v=3" },
    ],
    keywords: "Alan Munschy, portfolio, Rootline Robotics, robotics, mechanical engineering, Cornell, hackathons",
    authors: [{ name: "Alan Munschy" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
      {children}
      <Analytics/>
      <SpeedInsights/>
      </body>
    </html>
  );
}
