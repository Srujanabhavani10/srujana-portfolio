import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const body = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Srujana Bhavani — Software Engineer",
  description:
    "Software Engineer specializing in full-stack development. Building production-ready systems with React, Next.js, Node.js, and modern web technologies.",
  keywords: ["Software Engineer", "Full Stack Developer", "React", "Next.js", "Node.js", "Web Development"],
  authors: [{ name: "Srujana Bhavani" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Srujana Bhavani — Software Engineer",
    description: "Software Engineer specializing in full-stack development. Building production-ready systems with React, Next.js, Node.js, and modern web technologies.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/ai.png",
        width: 1200,
        height: 630,
        alt: "AI Complaint Grievance System — featured project",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Srujana Bhavani — Software Engineer",
    description: "Software Engineer specializing in full-stack development. Building production-ready systems with React, Next.js, Node.js, and modern web technologies.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Srujana Bhavani",
  jobTitle: "Software Engineer",
  email: "srujanabhavani10@gmail.com",
  url: "https://github.com/Srujanabhavani10",
  sameAs: [
    "https://www.linkedin.com/in/srujanabhavani10/",
    "https://github.com/Srujanabhavani10",
  ],
  knowsAbout: ["React", "Next.js", "Node.js", "TypeScript", "Full Stack Development"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="overflow-hidden antialiased">{children}</body>
    </html>
  );
}
