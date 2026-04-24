import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "600", "700", "900"],
});

/* ============================================================
   Global SEO Metadata
   ============================================================ */
export const metadata: Metadata = {
  metadataBase: new URL("https://www.medacali.com"),
  title: {
    default: "Meda Cali — Obrador Profesional y Maestro Panadero",
    template: "%s | Meda Cali",
  },
  description:
    "Meda Cali: panadería artesanal colombiana, arepas, tequeños, milhojas y mucho más. Obrador profesional con productos frescos y congelados. Pedidos por WhatsApp.",
  keywords: [
    "panadería colombiana",
    "obrador artesanal",
    "arepas de choclo",
    "tequeños",
    "milhojas",
    "pan colombiano",
    "meda cali",
    "comida latina",
    "panadería",
    "pastelería artesanal",
  ],
  authors: [{ name: "Meda Cali" }],
  creator: "Meda Cali",
  publisher: "Meda Cali",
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
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://www.medacali.com",
    siteName: "Meda Cali",
    title: "Meda Cali — Obrador Profesional y Maestro Panadero",
    description:
      "El auténtico sabor colombiano. Panadería artesanal con arepas, tequeños, milhojas y mucho más. Pedidos por WhatsApp.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Meda Cali — Obrador Profesional y Maestro Panadero",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Meda Cali — Obrador Profesional y Maestro Panadero",
    description: "El auténtico sabor colombiano. Panadería artesanal.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfairDisplay.variable}`}>
      <head>
        {/* Structured Data — LocalBusiness */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["FoodEstablishment", "Bakery", "LocalBusiness"],
              name: "Meda Cali",
              alternateName: "Meda Cali Obrador Profesional",
              description:
                "Obrador profesional y maestro panadero. Panadería artesanal colombiana con arepas, tequeños, milhojas y mucho más.",
              url: "https://www.medacali.com",
              logo: "https://www.medacali.com/logo-medacali.png",
              image: "https://www.medacali.com/og-image.jpg",
              servesCuisine: ["Colombian", "Latin American", "Bakery"],
              priceRange: "€€",
              telephone: "+34-600-000-000",
              email: "hola@medacali.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Dirección a confirmar",
                addressLocality: "Madrid",
                addressRegion: "Madrid",
                postalCode: "28000",
                addressCountry: "ES",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                  opens: "08:00",
                  closes: "20:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Sunday"],
                  opens: "09:00",
                  closes: "14:00",
                },
              ],
              sameAs: [
                "https://www.instagram.com/medacali",
                "https://www.facebook.com/medacali",
              ],
            }),
          }}
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
