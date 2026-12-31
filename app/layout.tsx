import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Geist, cut down to Latin characters and weights 400 to 700.
const geist = localFont({ src: "./fonts/GeistVF.woff2", variable: "--font-sans", weight: "400 700" });
const geistMono = localFont({ src: "./fonts/GeistMonoVF.woff2", variable: "--font-mono", weight: "400 700" });

const SITE = "https://www.vaibhav0509.com";
const TITLE = "Vaibhav Mishra | Frontend and AI Engineer";
const DESCRIPTION =
  "Software engineer building scalable frontend architectures, AI agents and developer tools. Creator of ChaosKraken, Journey Agent and AI Studio.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: "Vaibhav Mishra", url: SITE }],
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE, siteName: "Vaibhav Mishra", type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vaibhav Mishra",
  url: SITE,
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "Brevo" },
  sameAs: ["https://github.com/vaibhav0509", "https://www.linkedin.com/in/vaibhav-mishra0509/"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />
        <script src="https://journey-agentserver-production.up.railway.app/widget.js" data-api="https://journey-agentserver-production.up.railway.app" data-agent="vaibhav" async></script>
      </body>
    </html>
  );
}
