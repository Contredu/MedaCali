"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, MessageCircle, BookOpen, ShoppingCart } from "lucide-react";
import { NAV_LINKS, CATALOG_DROPDOWN, BUSINESS_INFO } from "@/lib/data";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen]       = useState(false);
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [isScrolled, setIsScrolled]       = useState(false);
  const dropdownRef                        = useRef<HTMLDivElement>(null);

  /* ---- Scroll detection ---- */
  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  /* ---- Close dropdown on outside click ---- */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsCatalogOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ---- Prevent body scroll when mobile menu open ---- */
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  return (
    <>
      <header
        role="banner"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md border-b border-brand-cream-2"
            : "bg-white border-b border-brand-cream-2"
        }`}
      >
        <nav
          role="navigation"
          aria-label="Navegación principal"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* ── Logo ── */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0 group" aria-label="Meda Cali - Inicio">
              <div className="relative w-12 h-12 lg:w-14 lg:h-14 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/logo-medacali.png"
                  alt="Meda Cali Logo"
                  fill
                  className="object-cover rounded-full border-2 border-brand-gold/50"
                  priority
                  sizes="(max-width:1024px) 48px, 56px"
                />
              </div>
              <div className="leading-tight">
                <p className="font-display font-black text-brand-dark text-xl lg:text-2xl tracking-tight leading-none">
                  Meda Cali
                </p>
                <p className="text-[10px] lg:text-[11px] text-brand-gold font-semibold tracking-wider uppercase leading-tight hidden sm:block">
                  Obrador Profesional
                </p>
              </div>
            </Link>

            {/* ── Desktop Navigation ── */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {NAV_LINKS.map((link) =>
                link.hasDropdown ? (
                  <div key={link.href} className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setIsCatalogOpen(!isCatalogOpen)}
                      aria-expanded={isCatalogOpen}
                      aria-haspopup="true"
                      className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-brand-dark hover:text-brand-gold transition-colors duration-200 rounded-lg hover:bg-brand-cream"
                    >
                      {link.label}
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-200 ${isCatalogOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {/* Dropdown */}
                    {isCatalogOpen && (
                      <div
                        role="menu"
                        className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-brand-cream-2 overflow-hidden animate-fade-in-up py-1"
                      >
                        {CATALOG_DROPDOWN.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            role="menuitem"
                            onClick={() => setIsCatalogOpen(false)}
                            className="block px-4 py-2.5 text-sm text-brand-dark hover:bg-brand-cream hover:text-brand-gold font-medium transition-colors duration-150"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-3 py-2 text-sm font-semibold text-brand-dark hover:text-brand-gold transition-colors duration-200 rounded-lg hover:bg-brand-cream"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>

            {/* ── CTA Buttons (Desktop) ── */}
            <div className="hidden lg:flex items-center gap-2">
              <Link
                href="/catalogo"
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-brand-dark border border-brand-dark/20 rounded-lg hover:border-brand-gold hover:text-brand-gold transition-all duration-200"
                aria-label="Ver catálogo completo"
              >
                <BookOpen size={15} />
                Catálogo
              </Link>
              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-brand-green rounded-lg hover:bg-brand-green-dark transition-all duration-200 hover:shadow-md"
                aria-label="Contactar por WhatsApp"
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>
              {/* Cart icon — future ecommerce */}
              {/* <button
                aria-label="Carrito de compras"
                className="relative p-2 text-brand-dark hover:text-brand-gold transition-colors rounded-lg hover:bg-brand-cream"
              >
                <ShoppingCart size={20} />
                <span className="absolute top-1 right-1 w-4 h-4 bg-brand-gold text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  0
                </span>
              </button> */}
            </div>

            {/* ── Mobile Hamburger ── */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-brand-green hover:bg-brand-cream rounded-lg transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={22} />
              </a>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={isMenuOpen}
                className="p-2 text-brand-dark hover:text-brand-gold hover:bg-brand-cream rounded-lg transition-colors"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* ── Mobile Menu Overlay ── */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ── Mobile Menu Drawer ── */}
      <aside
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        className={`fixed top-0 right-0 bottom-0 z-50 w-80 max-w-full bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out lg:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-5 border-b border-brand-cream-2 bg-brand-dark">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10">
              <Image src="/logo-medacali.png" alt="Meda Cali" fill className="object-contain" />
            </div>
            <div>
              <p className="font-display font-black text-white text-lg leading-none">Meda Cali</p>
              <p className="text-brand-gold text-[10px] font-semibold tracking-wider uppercase">Obrador Profesional</p>
            </div>
          </div>
          <button
            onClick={() => setIsMenuOpen(false)}
            aria-label="Cerrar menú"
            className="p-2 text-white/70 hover:text-white rounded-lg transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        {/* Drawer Links */}
        <nav className="flex-1 overflow-y-auto py-4">
          {NAV_LINKS.map((link) => (
            <div key={link.href}>
              <Link
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center px-6 py-3.5 text-brand-dark font-semibold hover:bg-brand-cream hover:text-brand-gold transition-colors text-base border-b border-brand-cream-2/50"
              >
                {link.label}
              </Link>
              {link.hasDropdown && (
                <div className="bg-brand-cream/60">
                  {CATALOG_DROPDOWN.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center pl-10 pr-6 py-2.5 text-brand-brown text-sm hover:text-brand-gold transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Drawer Footer CTAs */}
        <div className="p-5 border-t border-brand-cream-2 space-y-3 bg-brand-cream/50">
          <a
            href={BUSINESS_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3 bg-brand-green text-white font-bold rounded-xl hover:bg-brand-green-dark transition-colors"
          >
            <MessageCircle size={18} />
            Hacer un pedido
          </a>
          <Link
            href="/catalogo"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3 border-2 border-brand-gold text-brand-gold font-bold rounded-xl hover:bg-brand-gold hover:text-white transition-all"
          >
            <BookOpen size={18} />
            Ver Catálogo
          </Link>
        </div>
      </aside>

      {/* Spacer to offset fixed header */}
      <div className="h-16 lg:h-20" aria-hidden="true" />
    </>
  );
}
