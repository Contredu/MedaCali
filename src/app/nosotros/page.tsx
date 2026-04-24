import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { Heart, Award, Users, Leaf, ArrowRight, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sobre Nosotros",
  description:
    "Conoce la historia de Meda Cali: nuestros orígenes colombianos, nuestra pasión por la panadería artesanal y nuestro compromiso con la calidad y la tradición.",
  alternates: { canonical: "/nosotros" },
};

const VALUES = [
  { icon: Heart,  label: "Pasión",      desc: "Cada producto está hecho con amor y dedicación." },
  { icon: Award,  label: "Calidad",     desc: "Solo los mejores ingredientes en cada receta." },
  { icon: Users,  label: "Familia",     desc: "Una empresa familiar con raíces colombianas." },
  { icon: Leaf,   label: "Tradición",   desc: "Recetas que pasan de generación en generación." },
];

export default function NosotrosPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <div className="bg-brand-dark text-white py-16 lg:py-24 relative overflow-hidden text-center">
          <div className="absolute top-0 left-0 right-0 h-1 flex">
            <div className="flex-1 bg-colombia-yellow" />
            <div className="flex-1 bg-colombia-blue" />
            <div className="flex-1 bg-colombia-red" />
          </div>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <p className="text-brand-gold font-bold text-sm uppercase tracking-widest">Nuestra historia</p>
            <h1 className="font-display font-black text-4xl lg:text-6xl text-white">Sobre Meda Cali</h1>
            <p className="text-white/60 text-base lg:text-lg">
              Del corazón de Colombia a tu mesa.
            </p>
          </div>
        </div>

        {/* Story */}
        <section className="py-16 lg:py-24 bg-brand-cream" aria-label="Nuestra historia">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="space-y-6">
                <p className="section-label"><span>Nuestros orígenes</span></p>
                <h2 className="font-display font-black text-brand-dark text-3xl lg:text-4xl xl:text-5xl">
                  El sabor de casa,<br />
                  <span className="text-gradient-gold">aquí en Madrid</span>
                </h2>
                <div className="space-y-4 text-brand-brown/80 text-base lg:text-lg leading-relaxed">
                  <p>
                    Meda Cali nació de la nostalgia y el amor por los sabores colombianos.
                    Con el deseo de compartir lo auténtico, abrimos nuestro obrador artesanal
                    en Madrid, trayendo consigo las recetas más queridas de nuestra tierra.
                  </p>
                  <p>
                    Desde las arepas de choclo que recuerdan los mercados de Cali, hasta los
                    tequeños que no pueden faltar en ninguna reunión, cada producto que elaboramos
                    lleva consigo la esencia de Colombia.
                  </p>
                  <p>
                    Somos un obrador profesional comprometido con la calidad, la tradición y
                    el sabor que nos une a nuestras raíces.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link href="/catalogo" className="btn-primary">
                    Ver nuestros productos
                    <ArrowRight size={16} />
                  </Link>
                  <a href={BUSINESS_INFO.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-outline-gold">
                    <MessageCircle size={16} />
                    Contáctanos
                  </a>
                </div>
              </div>
              {/* Image */}
              <div className="relative aspect-square max-w-lg mx-auto lg:max-w-none rounded-3xl overflow-hidden shadow-lg">
                <Image
                  src="/logo-medacali.png"
                  alt="Meda Cali — El auténtico maestro panadero"
                  fill
                  className="object-contain p-8 bg-brand-cream-2"
                  sizes="(max-width:1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-14 lg:py-20 bg-white" aria-label="Nuestros valores">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 space-y-3">
              <p className="section-label justify-center"><span>Lo que nos define</span></p>
              <h2 className="font-display font-black text-brand-dark text-3xl lg:text-4xl">Nuestros valores</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {VALUES.map(({ icon: Icon, label, desc }) => (
                <div key={label} className="text-center p-6 rounded-2xl bg-brand-cream hover:shadow-card transition-shadow duration-300 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-brand-gold/15 flex items-center justify-center mx-auto">
                    <Icon size={22} className="text-brand-gold" />
                  </div>
                  <h3 className="font-display font-bold text-brand-dark text-xl">{label}</h3>
                  <p className="text-brand-brown/75 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
