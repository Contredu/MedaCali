import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import HomeVsBusiness from "@/components/sections/HomeVsBusiness";
import FeatureStrip from "@/components/sections/FeatureStrip";

export const metadata: Metadata = {
  title: "Meda Cali — Obrador Profesional y Maestro Panadero",
  description:
    "El auténtico sabor colombiano. Arepas, tequeños, milhojas y más productos artesanales. Obrador profesional con entrega local y pedidos por WhatsApp.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        {/* Skip to main content for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-brand-gold focus:text-white focus:rounded-lg focus:font-bold"
        >
          Saltar al contenido principal
        </a>

        <Hero />
        <FeaturedProducts />
        <HomeVsBusiness />
        <FeatureStrip />
      </main>
      <Footer />
    </>
  );
}
