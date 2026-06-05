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
  title: "Cozmo GTM Copilot — agent that runs Cozmo's funnel",
  description:
    "A Cozmo operator describes who to call this week. An LLM agent ranks real US restoration franchises + P&C carriers with reasoning and drafts 3 angled outbound variants — Pain-first, Outcome-first, Curiosity-first — each self-graded. Built for the Cozmo GTM-Engineer-Intern role.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
