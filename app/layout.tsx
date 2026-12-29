import type { Metadata, Viewport } from "next";
import { Caveat_Brush, Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_NAME, SITE_URL } from "./content";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter-tight",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat_Brush({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-caveat",
  display: "swap",
});

const title = "Bongolava Maitso — Aire Protégée du Corridor Forestier Bongolava";
const description =
  "Association Fikambanana Bongolava Maitso : gestion durable de l'Aire Protégée du Corridor Forestier Bongolava (60 589 ha, région Sofia, Madagascar) et développement des communautés locales.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s | ${SITE_NAME}`,
  },
  description,
  applicationName: SITE_NAME,
  keywords: [
    "Bongolava Maitso",
    "Fikambanana Bongolava Maitso",
    "Corridor Forestier Bongolava",
    "aire protégée Madagascar",
    "région Sofia",
    "Port-Bergé",
    "Mampikony",
    "conservation biodiversité",
    "lémuriens",
    "reboisement Madagascar",
  ],
  authors: [{ name: "Fikambanana Bongolava Maitso" }],
  creator: "Fikambanana Bongolava Maitso",
  publisher: "Fikambanana Bongolava Maitso",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_MG",
    url: SITE_URL,
    siteName: SITE_NAME,
    title,
    description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Paysage du corridor forestier Bongolava à Madagascar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: { telephone: false },
  category: "environment",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#103d31",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "Fikambanana Bongolava Maitso",
  alternateName: "Bongolava Maitso",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  image: `${SITE_URL}/og.jpg`,
  description,
  email: CONTACT_EMAIL,
  telephone: CONTACT_PHONE,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Port-Bergé",
    addressRegion: "Sofia",
    addressCountry: "MG",
  },
  areaServed: "Aire Protégée du Corridor Forestier Bongolava, Madagascar",
  knowsLanguage: ["fr", "mg"],
  sameAs: [
    "https://www.facebook.com/profile.php?id=100087973928660",
    "https://www.linkedin.com/company/FBM",
    "https://www.twitter.com/FBM",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${interTight.variable} ${inter.variable} ${caveat.variable}`}>
      <body>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-canopy focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Aller au contenu
        </a>
        <div id="contenu">{children}</div>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      </body>
    </html>
  );
}

const ld = jsonLd;
