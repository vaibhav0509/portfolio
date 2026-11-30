import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vaibhav Mishra — Frontend Engineer",
  description:
    "Frontend engineer with 5 years of experience building products users actually enjoy using. Now building AI products, like Journey Agent and AI Studio.",
  keywords: [
    "Vaibhav Mishra",
    "frontend engineer",
    "React developer",
    "TypeScript",
    "AI engineering",
    "Next.js",
    "portfolio",
  ],
  authors: [{ name: "Vaibhav Mishra" }],
  openGraph: {
    title: "Vaibhav Mishra — Frontend Engineer",
    description:
      "5 years of frontend craft. Recently obsessed with AI engineering.",
    url: "https://vaibhavmishra.dev",
    siteName: "Vaibhav Mishra",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vaibhav Mishra — Frontend Engineer",
    description:
      "5 years of frontend craft. Recently obsessed with AI engineering.",
  },
  metadataBase: new URL("https://vaibhavmishra.dev"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="font-sans">
        {children}
      <script src="https://journey-agentserver-production.up.railway.app/widget.js" data-api="https://journey-agentserver-production.up.railway.app" data-agent="vaibhav" async></script>
      </body>
    </html>
  );
}
