import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Leaf, ChefHat, Heart, ArrowRight } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/data";

const BADGES = [
  { icon: Leaf,     label: "Ingredientes", sub: "de calidad" },
  { icon: ChefHat,  label: "Elaboración",  sub: "Artesanal" },
  { icon: Heart,    label: "Sabor que",    sub: "nos une" },
];

export default function Hero() {
  return (
    <section
      aria-label="Hero — El auténtico sabor colombiano"
      className="relative min-h-[580px] lg:min-h-[680px] overflow-hidden bg-brand-dark-2"
    >
      {/* ── Background image ── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Productos artesanales colombianos - arepas, pan y dulces"
          fill
          priority
          className="object-cover object-center opacity-45"
          sizes="100vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark-2/95 via-brand-dark/80 to-brand-dark/30" />
        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-cream to-transparent" />
      </div>

      {/* ── Colombia flag accent strip ── */}
      <div className="absolute top-0 left-0 right-0 h-1 z-10 flex">
        <div className="flex-1 bg-colombia-yellow" />
        <div className="flex-1 bg-colombia-blue" />
        <div className="flex-1 bg-colombia-red" />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[540px] lg:min-h-[640px] py-16 lg:py-20">

          {/* Left: Text */}
          <div className="space-y-6 lg:space-y-7">
            {/* Tag */}
            <div className="animate-fade-in-up delay-100">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-gold/20 border border-brand-gold/30 rounded-full text-brand-gold text-xs font-bold tracking-widest uppercase">
                🇨🇴 Panadería Artesanal Colombiana
              </span>
            </div>

            {/* Headline */}
            <div className="animate-fade-in-up delay-200">
              <h1 className="font-display font-black text-white text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight">
                El Auténtico
                <br />
                <span className="text-gradient-gold">Sabor</span>
                <br />
                Colombiano
              </h1>
            </div>

            {/* Subtitle */}
            <div className="animate-fade-in-up delay-300">
              <p className="text-brand-gold font-bold text-lg lg:text-xl tracking-wide uppercase">
                Obrador Profesional y Maestro Panadero
              </p>
              <p className="text-white/70 text-base lg:text-lg mt-2 max-w-md leading-relaxed">
                Panadería, repostería y productos colombianos elaborados con
                recetas tradicionales, para disfrutar en casa o en tu negocio.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start gap-3 animate-fade-in-up delay-400">
              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-cta-pedido"
                className="btn-primary text-base px-6 py-3.5 animate-pulse-gold"
                aria-label="Hacer mi pedido por WhatsApp"
              >
                <ShoppingCart size={18} />
                Hacer mi pedido
              </a>
              <Link
                href="/catalogo"
                id="hero-cta-catalogo"
                className="btn-outline-gold border-white/40 text-white hover:border-brand-gold px-6 py-3.5 text-base"
                aria-label="Ver catálogo completo"
              >
                Ver catálogo
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* 3 Badges */}
            <div className="flex flex-wrap gap-4 pt-2 animate-fade-in-up delay-500">
              {BADGES.map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 bg-white/8 backdrop-blur-sm border border-white/15 rounded-xl px-3.5 py-2.5"
                >
                  <div className="w-8 h-8 rounded-full bg-brand-gold/20 border border-brand-gold/30 flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-brand-gold" />
                  </div>
                  <div className="text-white leading-tight">
                    <p className="text-xs font-semibold">{label}</p>
                    <p className="text-[11px] text-white/60">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Decorative visual on large screens */}
          <div className="hidden lg:flex items-center justify-center relative">
            {/* Circular logo glow */}
            <div className="relative w-80 h-80 xl:w-96 xl:h-96 animate-float">
              <div className="absolute inset-0 rounded-full bg-brand-gold/10 blur-3xl" />
              <div className="absolute inset-4 rounded-full border-2 border-brand-gold/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-56 h-56 xl:w-64 xl:h-64">
                  <Image
                    src="/logo-medacali.png"
                    alt="Meda Cali - Obrador Profesional y Maestro Panadero"
                    fill
                    className="object-cover rounded-4xl drop-shadow-2xl"
                    sizes="(max-width: 1280px) 224px, 256px"
                  />
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 left-8 bg-white rounded-2xl shadow-lg shadow-brand-gold/50 px-4 py-3 flex items-center gap-3 animate-fade-in-up delay-400">
              <div className="w-10 h-10 bg-brand-gold/15 rounded-xl flex items-center justify-center">
                <ChefHat size={20} className="text-brand-gold" />
              </div>
              <div>
                <p className="font-bold text-brand-dark text-sm">Hecho a mano</p>
                <p className="text-brand-brown text-xs">Recetas tradicionales</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
