import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, ArrowRight, Star } from "lucide-react";
import { FEATURED_PRODUCTS, type Product } from "@/lib/data";

function ProductCard({ product }: { product: Product }) {
  const whatsappMsg = encodeURIComponent(
    `Hola Meda Cali! Me gustaría pedir: ${product.name}`
  );

  return (
    <article
      className="bg-white rounded-2xl overflow-hidden shadow-card card-hover group flex flex-col"
      aria-label={`Producto: ${product.name}`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-cream-2">
        {product.badge && (
          <div
            className={`absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-xs font-bold ${product.badgeColor}`}
          >
            {product.badge}
          </div>
        )}
        {product.frozen && (
          <div className="absolute top-3 right-3 z-10 px-2 py-1 bg-colombia-blue/90 text-white rounded-full text-[10px] font-bold">
            ❄ Congelado
          </div>
        )}
        <Image
          src={product.imageSrc}
          alt={product.imageAlt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <h3 className="font-display font-bold text-brand-dark text-lg leading-tight group-hover:text-brand-gold transition-colors duration-200">
          {product.name}
        </h3>
        <p className="text-brand-brown/80 text-sm leading-relaxed flex-1">
          {product.description}
        </p>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-2 pt-3 border-t border-brand-cream-2">
          <div>
            <span className="text-xl font-black text-brand-dark">
              {product.price.toFixed(2)} €
            </span>
            <span className="text-brand-brown/60 text-xs ml-1">/ {product.priceUnit}</span>
          </div>
          {/* <a
            href={`https://wa.me/34600000000?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            id={`add-product-${product.id}`}
            aria-label={`Añadir ${product.name} al pedido`}
            className="btn-green text-xs px-3 py-2 gap-1.5"
          >
            <ShoppingCart size={14} />
            Añadir
          </a> */}
        </div>
      </div>
    </article>
  );
}

export default function FeaturedProducts() {
  return (
    <section
      aria-labelledby="featured-heading"
      className="py-16 lg:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-12 space-y-3">
          <p className="section-label justify-center">
            <span>Los favoritos</span>
          </p>
          <h2
            id="featured-heading"
            className="font-display font-black text-brand-dark text-3xl sm:text-4xl lg:text-5xl"
          >
            Nuestros más pedidos
          </h2>
          <p className="text-brand-brown/70 text-base lg:text-lg max-w-xl mx-auto">
            Los productos que más enamoran a nuestros clientes, hechos con
            recetas auténticas colombianas.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center mt-10">
          <Link
            href="/catalogo"
            id="featured-catalog-cta"
            className="btn-outline-gold text-brand-gold border-brand-gold px-7 py-3 text-sm"
            aria-label="Ver el catálogo completo de productos"
          >
            Ver todo el catálogo
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
