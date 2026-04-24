import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Filter } from "lucide-react";
import { PRODUCTS, CATEGORIES, BUSINESS_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Catálogo",
  description:
    "Descubre toda la gama de productos artesanales de Meda Cali: arepas, tequeños, pan de bono, milhojas y mucho más. Frescos y congelados disponibles.",
  alternates: { canonical: "/catalogo" },
};

export default function CatalogoPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Page Header */}
        <div className="bg-brand-dark text-white py-14 lg:py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-0 right-0 h-1 flex">
              <div className="flex-1 bg-colombia-yellow" />
              <div className="flex-1 bg-colombia-blue" />
              <div className="flex-1 bg-colombia-red" />
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
            <p className="text-brand-gold font-bold text-sm uppercase tracking-widest">Meda Cali</p>
            <h1 className="font-display font-black text-4xl lg:text-6xl text-white">
              Nuestro Catálogo
            </h1>
            <p className="text-white/60 text-base lg:text-lg max-w-xl mx-auto">
              Todos nuestros productos artesanales elaborados con recetas colombianas tradicionales.
            </p>
          </div>
        </div>

        {/* Categories filter */}
        <div className="bg-white border-b border-brand-cream-2 sticky top-16 lg:top-20 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide pb-1">
              <div className="flex items-center gap-1.5 text-brand-brown text-sm font-semibold flex-shrink-0">
                <Filter size={15} />
                Filtrar:
              </div>
              <Link
                href="/catalogo"
                className="flex-shrink-0 px-4 py-1.5 bg-brand-dark text-white text-sm font-semibold rounded-full"
              >
                Todos
              </Link>
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/catalogo?categoria=${cat.slug}`}
                  className="flex-shrink-0 px-4 py-1.5 text-brand-dark text-sm font-semibold rounded-full border border-brand-cream-2 hover:border-brand-gold hover:text-brand-gold transition-all duration-200 whitespace-nowrap"
                >
                  {cat.icon} {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <section className="py-14 lg:py-20 bg-brand-cream" aria-label="Productos">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6">
              {PRODUCTS.map((product) => {
                const msg = encodeURIComponent(`Hola Meda Cali! Me gustaría pedir: ${product.name}`);
                return (
                  <article
                    key={product.id}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-card card-hover flex flex-col"
                  >
                    <div className="relative aspect-square overflow-hidden bg-brand-cream-2">
                      {product.badge && (
                        <span className={`absolute top-2 left-2 z-10 px-2 py-0.5 rounded-full text-[11px] font-bold ${product.badgeColor}`}>
                          {product.badge}
                        </span>
                      )}
                      {product.frozen && (
                        <span className="absolute top-2 right-2 z-10 px-2 py-0.5 bg-colombia-blue/90 text-white rounded-full text-[10px] font-bold">
                          ❄ Congelado
                        </span>
                      )}
                      <Image
                        src={product.imageSrc}
                        alt={product.imageAlt}
                        fill
                        className="object-cover"
                        sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <h2 className="font-display font-bold text-brand-dark text-base leading-tight mb-1">
                        {product.name}
                      </h2>
                      <p className="text-brand-brown/75 text-xs leading-relaxed flex-1 mb-3">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between pt-3 border-t border-brand-cream-2">
                        <div>
                          <span className="font-black text-brand-dark text-lg">{product.price.toFixed(2)}€</span>
                          <span className="text-[11px] text-brand-brown/50 ml-1">/ {product.priceUnit}</span>
                        </div>
                        <a
                          href={`https://wa.me/34600000000?text=${msg}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-green text-xs px-3 py-1.5 gap-1"
                          aria-label={`Pedir ${product.name}`}
                        >
                          <ShoppingCart size={13} />
                          Pedir
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
