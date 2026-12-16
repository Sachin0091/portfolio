import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import { site, skills } from "@/lib/data";
import "./globals.css";

const sans = Schibsted_Grotesk({
  variable: "--font-sans-face",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} - SOC Analyst & Threat Hunter in Kathmandu, Nepal`,
    template: `%s - ${site.name}`,
  },
  description: site.summary,
  keywords: [
    "Sachin Gautam",
    "SOC Analyst",
    "Cybersecurity",
    "Security Operations Center",
    "Threat Hunting",
    "Incident Response",
    "SIEM",
    "MITRE ATT&CK",
    "Nepal Cybersecurity",
    "Ethical Hacker Nepal",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: site.url,
  },
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.name} - ${site.role}`,
    description: site.summary,
    siteName: site.name,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name} - ${site.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} - ${site.role}`,
    description: site.summary,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0b1220" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
  colorScheme: "dark",
};

const person = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  url: site.url,
  image: `${site.url}/profile.jpg`,
  email: `mailto:${site.email}`,
  jobTitle: "Cybersecurity Analyst",
  description: site.summary,
  address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Presidential Graduate School" },
  knowsAbout: [
    "Security Operations Center",
    "SIEM",
    "Threat hunting",
    "Incident response",
    "MITRE ATT&CK",
    "OSINT",
    "Digital forensics",
    "Python",
  ],
  hasOccupation: {
    "@type": "Occupation",
    name: "SOC Analyst",
    skills: skills.flatMap((g) => g.items).join(", "),
  },
  sameAs: [site.social.github, site.social.linkedin, site.social.tryhackme],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profile`,
      url: site.url,
      name: `${site.name} - ${site.role}`,
      inLanguage: "en",
      mainEntity: { "@id": `${site.url}/#person` },
    },
    person,
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}/#person` },
    },
  ],
};

// Escape "<" so no data value can close the script element early.
const jsonLdHtml = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} antialiased`}
      data-scroll-behavior="smooth"
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdHtml }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
