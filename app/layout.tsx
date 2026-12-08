import type { Metadata } from "next";
import { Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

// next/font downloads the files at build time and serves them from this
// site, so nothing is requested from Google when a visitor loads a page.
const atkinson = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // DRAFT: the site is up for Amanda to review, with stand-in photos and
  // unconfirmed details, so search engines are told to stay out. Remove this
  // line and restore app/robots.ts at launch.
  robots: { index: false, follow: false },
  title: {
    default:
      "Mediation and Advocacy in North Brisbane & Moreton Bay | Amanda, Practical Help Services",
    template: "%s | Amanda, Practical Help Services Brisbane",
  },
  description:
    "Mediation for families, neighbours and businesses, and advocacy for aged care, NDIS and school issues. I'm Amanda, an accredited mediator in North Brisbane and Moreton Bay. First phone chat free.",
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: site.name,
  },
};

const offer = (name: string, price: string, unit: string) => ({
  "@type": "Offer",
  name,
  price,
  priceCurrency: "AUD",
  description: unit,
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  telephone: "+61494010345",
  email: site.email,
  founder: { "@type": "Person", name: "Amanda" },
  areaServed: ["North Brisbane", "Moreton Bay"],
  openingHours: "Mo-Fr 09:00-16:00",
  priceRange: "$65 to $800",
  identifier: {
    "@type": "PropertyValue",
    propertyID: "ABN",
    value: site.abn,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: [
      {
        "@type": "Service",
        name: "Mediation",
        serviceType: "Mediation services",
        offers: [
          offer("Intake interview", "100", "Per person, 1 hour maximum"),
          offer("Half-day mediation", "350", "Per person, plus GST"),
          offer("Full-day mediation", "800", "Per person, plus GST"),
        ],
      },
      {
        "@type": "Service",
        name: "Advocacy",
        serviceType: "Advocacy for aged care, NDIS and school issues",
        offers: [offer("Advocacy", "100", "Per hour, any location")],
      },
      {
        "@type": "Service",
        name: "Tutoring",
        serviceType: "One-to-one tutoring",
        offers: [
          offer("Online tutoring", "65", "Per hour"),
          offer("In-person tutoring", "85", "Per hour, including some travel"),
        ],
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" className={atkinson.variable}>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
