import { googleMapsUrl } from "@/data/reviews";

export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": "https://claimremedyadjusters.com/#business",
        name: "Claim Remedy Adjusters",
        url: "https://claimremedyadjusters.com",
        logo: "https://claimremedyadjusters.com/brand_assets/logo.png",
        image: "https://claimremedyadjusters.com/brand_assets/logo.png",
        description:
          "Florida public adjusters representing homeowners and commercial property owners on property insurance claims. Claim reviews in English and Spanish from our Miami Lakes office.",
        telephone: "+13057331670",
        email: "office@cradjusters.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "7900 Oak Ln #400",
          addressLocality: "Miami Lakes",
          addressRegion: "FL",
          postalCode: "33016",
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 25.9081,
          longitude: -80.3106,
        },
        areaServed: [
          { "@type": "State", name: "Florida" },
          { "@type": "City", name: "Miami" },
          { "@type": "City", name: "Miami Lakes" },
          { "@type": "City", name: "Hialeah" },
          { "@type": "City", name: "Doral" },
          { "@type": "City", name: "Fort Lauderdale" },
          { "@type": "City", name: "West Palm Beach" },
        ],
        hasMap: googleMapsUrl,
        sameAs: [
          "https://www.facebook.com/claimremedyadjusters",
          "https://www.instagram.com/claimremedyadjusters",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "18:00",
          },
        ],
        knowsAbout: [
          "Hurricane insurance claims",
          "Water damage claims",
          "Fire and smoke damage claims",
          "Roof damage insurance claims",
          "Property insurance appraisal",
          "Denied insurance claims",
          "Underpaid insurance claims",
          "Florida public adjusting",
        ],
        slogan: "Your Claim. Our Fight.",
        foundingLocation: {
          "@type": "Place",
          name: "Miami Lakes, Florida",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+13057331670",
          contactType: "customer service",
          availableLanguage: ["English", "Spanish"],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://claimremedyadjusters.com/#website",
        url: "https://claimremedyadjusters.com",
        name: "Claim Remedy Adjusters",
        publisher: { "@id": "https://claimremedyadjusters.com/#business" },
        inLanguage: ["en-US", "es-US"],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
