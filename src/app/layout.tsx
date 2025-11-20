import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agentic Operations OS",
  description:
    "Design, observe, and scale autonomous workflows with human checkpoints, observability, and enterprise guardrails.",
  metadataBase: new URL("https://agentic-e0c77a8d.vercel.app"),
  openGraph: {
    title: "Agentic Operations OS",
    description:
      "Design, observe, and scale autonomous workflows with human checkpoints, observability, and enterprise guardrails.",
    url: "https://agentic-e0c77a8d.vercel.app",
    siteName: "Agentic",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Agentic Operations OS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic Operations OS",
    description:
      "Design, observe, and scale autonomous workflows with human checkpoints, observability, and enterprise guardrails.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
