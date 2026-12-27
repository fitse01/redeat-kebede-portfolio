import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { ThemeProvider, themeInitScript } from "@/lib/theme";
import { portfolio } from "@/content/portfolio";
import {
  CONTENT_UPDATED,
  PERSON_ID,
  SEO_DESCRIPTION,
  SEO_TITLE,
  SITE_URL,
  VERIFIED_PROFILES,
  WEBSITE_ID,
  isProduction,
  jsonLd,
} from "@/lib/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], preload: false });
const { profile } = portfolio;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SEO_TITLE, template: `%s | ${profile.name}` },
  description: SEO_DESCRIPTION,
  applicationName: `${profile.name} | Portfolio`,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  keywords: [
    "Redeat Kebede",
    "Redeat Kebede developer",
    "Redeat Kebede portfolio",
    "full-stack developer Virginia",
    "full-stack developer in Virginia",
    "Next.js developer Virginia",
    "React developer Virginia",
    "Node.js developer",
    "web developer Virginia",
    "mobile app developer",
    "accessible web development",
  ],
  formatDetection: { telephone: false, email: false, address: false },
  alternates: { canonical: "/" },
  robots: isProduction
    ? {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
      }
    : { index: false, follow: false },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    locale: "en_US",
    firstName: profile.firstName,
    lastName: profile.lastName,
  },
  twitter: { card: "summary_large_image", title: SEO_TITLE, description: SEO_DESCRIPTION },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#F8F5EF",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const knowsAbout = [...new Set(portfolio.skills.map((sk) => sk.name))];
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: profile.name,
        description: SEO_DESCRIPTION,
        inLanguage: "en-US",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: SEO_TITLE,
        isPartOf: { "@id": WEBSITE_ID },
        inLanguage: "en-US",
        dateModified: CONTENT_UPDATED,
        mainEntity: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: profile.name,
        givenName: profile.firstName,
        familyName: profile.lastName,
        jobTitle: profile.title,
        description: SEO_DESCRIPTION,
        url: SITE_URL,
        image: `${SITE_URL}${profile.avatarUrl}`,
        email: `mailto:${profile.email}`,
        address: { "@type": "PostalAddress", addressRegion: "VA", addressCountry: "US" },
        homeLocation: { "@type": "Place", name: "Virginia, USA" },
        knowsAbout,
        ...(VERIFIED_PROFILES.length > 0 && { sameAs: VERIFIED_PROFILES }),
      },
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(graph)} />
      </head>
      <body className="min-h-dvh">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
