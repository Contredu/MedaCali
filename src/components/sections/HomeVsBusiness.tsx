import Link from "next/link";
import Image from "next/image";
import { Home, Briefcase, ArrowRight } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/data";

export default function HomeVsBusiness() {
  return (
    <section
      aria-label="Para casa y para tu negocio"
      className="py-16 lg:py-24 bg-brand-cream"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">

          {/* ── Card 1: Para casa ── */}
          <article className="relative rounded-3xl overflow-hidden bg-brand-dark group min-h-[320px] lg:min-h-[400px]">
            {/* BG image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/home-card.jpg"
                alt="Productos artesanales Meda Cali para disfrutar en casa"
                fill
                className="object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-500"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-brand-dark-2/90 to-brand-dark/60" />
            </div>

            {/* Content */}
            <div className="relative z-10 p-8 lg:p-10 flex flex-col h-full min-h-[320px] lg:min-h-[400px]">
              <div className="w-12 h-12 rounded-2xl bg-brand-gold/20 border border-brand-gold/30 flex items-center justify-center mb-5">
                <Home size={22} className="text-brand-gold" />
              </div>
              <h2 className="font-display font-black text-white text-2xl lg:text-3xl xl:text-4xl leading-tight mb-3">
                Disfruta en casa
              </h2>
              <p className="text-brand-gold font-bold text-base mb-3">
                Para ti y tu familia
              </p>
              <p className="text-white/65 text-sm lg:text-base leading-relaxed flex-1 max-w-sm">
                Descubre nuestros productos frescos, recién horneados y listos
                para disfrutar en los mejores momentos.
              </p>
              <div className="mt-6">
                <Link
                  href="/catalogo"
                  id="home-card-catalogo"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-gold text-white font-bold text-sm rounded-xl hover:bg-brand-gold-dark transition-all duration-200 hover:shadow-lg group/btn"
                  aria-label="Ver catálogo de productos"
                >
                  Ver Catálogo
                  <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </div>
          </article>

          {/* ── Card 2: Para tu negocio ── */}
          <article className="relative rounded-3xl overflow-hidden bg-brand-cream-2 border border-brand-gold/20 group min-h-[320px] lg:min-h-[400px]">
            {/* BG image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/business-card.jpg"
                alt="Meda Cali - Catálogo B2B para restaurantes y tiendas"
                fill
                className="object-cover opacity-15 group-hover:opacity-25 transition-opacity duration-500 object-right"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-brand-cream/95 to-brand-cream-2/80" />
            </div>

            {/* Content */}
            <div className="relative z-10 p-8 lg:p-10 flex flex-col h-full min-h-[320px] lg:min-h-[400px]">
              <div className="w-12 h-12 rounded-2xl bg-brand-dark/10 border border-brand-dark/15 flex items-center justify-center mb-5">
                <Briefcase size={22} className="text-brand-dark" />
              </div>
              <h2 className="font-display font-black text-brand-dark text-2xl lg:text-3xl xl:text-4xl leading-tight mb-3">
                ¿Tienes un negocio?
              </h2>
              <p className="text-brand-gold font-bold text-base mb-3">
                Somos tu aliado
              </p>
              <p className="text-brand-brown/80 text-sm lg:text-base leading-relaxed flex-1 max-w-sm">
                Productos congelados, masas listas y la calidad que tu negocio
                necesita. Distribución para restaurantes, cafeterías y tiendas.
              </p>
              <div className="mt-6">
                <Link
                  href="/venta-mayorista"
                  id="home-card-b2b"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-brand-dark text-brand-dark font-bold text-sm rounded-xl hover:bg-brand-dark hover:text-white transition-all duration-200 group/btn"
                  aria-label="Conocer catálogo B2B"
                >
                  Conoce nuestro catálogo B2B
                  <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
