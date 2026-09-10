import type { Metadata } from "next";
import { Space_Grotesk, Montserrat, JetBrains_Mono } from "next/font/google";
import "../styles/globals.css";
import Providers from "@/components/Providers";
import ScrollToTop from "@/components/ScrollToTop";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import ClickSpark from "@/components/ClickSpark";
import Particles from "@/components/Particles";

// TODO (domain): Once custom domain is live, replace this constant throughout.
// e.g. "https://isaonline.in" or your actual domain.
const SITE_URL = "https://indian-skating-academy.vercel.app";

// Display headings — sharp, geometric, modern technical style
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// Wordmark fallback
const spaceGroteskWordmark = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-wordmark",
  weight: ["400", "700"],
  display: "swap",
});

// Body text — bold, premium, highly readable sports sans-serif
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// Monospace — technical labels and data
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ISA — Indian Skating Academy | Speed is the Language",
    template: "%s | Indian Skating Academy",
  },
  description:
    "India's premier inline skating academy, Nagpur. Training champions in speed skating, artistic freestyle, slalom, and aggressive/stunt skating. Mon–Sat batches. Enroll today.",
  keywords: [
    "inline skating academy",
    "skating academy Nagpur",
    "speed skating India",
    "artistic freestyle skating",
    "slalom skating",
    "roller skating classes",
    "ISA skating",
    "Indian Skating Academy",
    "skating coaching Nagpur",
    "competitive skating India",
  ],
  authors: [{ name: "Indian Skating Academy", url: SITE_URL }],
  creator: "Indian Skating Academy",
  publisher: "Indian Skating Academy",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Indian Skating Academy",
    title: "ISA — Indian Skating Academy | Speed is the Language",
    description:
      "India's premier inline skating academy. 250+ athletes trained, 60+ national medals, 15+ years of excellence. Join us — the rink is waiting.",
    images: [
      {
        // TODO (ISA owner): Add a real OG cover image at public/images/og-cover.jpg (1200×630px recommended)
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Indian Skating Academy — Athletes in Action",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ISA — Indian Skating Academy",
    description:
      "Speed is the language. The rink is the page. Join India's premier inline skating academy.",
    images: ["/images/og-cover.jpg"],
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
};

// LocalBusiness (SportsActivityLocation) JSON-LD schema for Google rich results
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  "@id": `${SITE_URL}/#organization`,
  name: "Indian Skating Academy",
  alternateName: "ISA",
  url: SITE_URL,
  telephone: "+917447444707",
  email: "info@skatingacademy.in",
  description:
    "India's premier inline skating academy offering world-class coaching in speed skating, artistic freestyle, slalom, and aggressive/stunt skating.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near NIT Ground",
    addressLocality: "Nagpur",
    addressRegion: "Maharashtra",
    postalCode: "440022",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    // TODO (ISA owner): Replace with exact GPS coordinates of your primary location
    latitude: "21.1458",
    longitude: "79.0882",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "06:00",
      closes: "20:00",
    },
  ],
  sport: ["Inline Skating", "Speed Skating", "Artistic Freestyle Skating", "Slalom Skating"],
  priceRange: "₹₹",
  areaServed: [
    { "@type": "City", name: "Nagpur" },
    { "@type": "State", name: "Maharashtra" },
  ],
  sameAs: [
    // TODO (ISA owner): Uncomment and replace with real verified social URLs
    // "https://www.instagram.com/YOUR_REAL_HANDLE",
    // "https://www.facebook.com/YOUR_REAL_HANDLE",
    // "https://www.youtube.com/@YOUR_REAL_HANDLE",
  ],
};

const themeScript = `
(function() {
  try {
    document.documentElement.setAttribute('data-theme', 'light');
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${spaceGroteskWordmark.variable} ${montserrat.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body>
        <ScrollToTop />
        <Providers>
          <ClickSpark
            sparkColor="#00C2FF"
            sparkSize={10}
            sparkRadius={15}
            sparkCount={8}
            duration={400}
          >
            <SmoothScroll>
              <div className="static-background">
                <div className="gradient-glow" />
              </div>
              <div className="noise-overlay" />
              <Particles particleCount={50} particleColor="#00C2FF" speed={0.3} />
              <CustomCursor />
              <Navigation />
              {children}
              <Footer />
            </SmoothScroll>
          </ClickSpark>
        </Providers>
      </body>
    </html>
  );
}
