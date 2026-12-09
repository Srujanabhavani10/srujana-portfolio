import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const display = localFont({
  src: "./fonts/cormorant-garamond-latin-wght-normal.woff2",
  variable: "--font-display",
  weight: "400 700",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const body = localFont({
  src: "./fonts/outfit-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "300 600",
  display: "swap",
});

const mono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-mono",
  display: "swap",
  adjustFontFallback: false,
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
      <body className="antialiased">{children}</body>
    </html>
  );
}
