import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/ui/SocialIcons";
import { BUSINESS_INFO } from "@/lib/data";

const FOOTER_LINKS = [
  { label: "Catálogo",             href: "/catalogo" },
  { label: "Venta al Mayor",       href: "/venta-mayorista" },
  { label: "Sobre Nosotros",       href: "/nosotros" },
  { label: "Contacto",             href: "/contacto" },
  { label: "Política de Privacidad", href: "/privacidad" },
  { label: "Términos y Condiciones", href: "/terminos" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer role="contentinfo" className="bg-brand-dark text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* ── Col 1: Brand ── */}
          <div className="space-y-5">
            <Link href="/" aria-label="Meda Cali — Volver al inicio" className="inline-flex items-center gap-3 group">
              <div className="relative w-14 h-14 flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/logo-medacali.png"
                  alt="Logo Meda Cali"
                  fill
                  className="object-cover rounded-full border-2 border-brand-gold/50"
                  sizes="56px"
                />
              </div>
              <div>
                <p className="font-display font-black text-white text-xl leading-none">Meda Cali</p>
                <p className="text-brand-gold text-[10px] font-semibold tracking-widest uppercase mt-0.5">
                  Obrador Profesional
                </p>
              </div>
            </Link>
            <p className="text-white/65 text-sm leading-relaxed">
              Obrador profesional y maestro panadero. Panadería artesanal colombiana con
              tradición, calidad y sabor que nos representa.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              <a
                href={BUSINESS_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Meda Cali"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-gold flex items-center justify-center transition-all duration-200 hover:scale-110"
              >
                <InstagramIcon size={17} />
              </a>
              <a
                href={BUSINESS_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de Meda Cali"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-gold flex items-center justify-center transition-all duration-200 hover:scale-110"
              >
                <FacebookIcon size={17} />
              </a>
              <a
                href={BUSINESS_INFO.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de Meda Cali"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-green flex items-center justify-center transition-all duration-200 hover:scale-110"
              >
                <MessageCircle size={17} />
              </a>
            </div>
          </div>

          {/* ── Col 2: Contact ── */}
          <div className="space-y-4">
            <h3 className="font-display text-white font-bold text-lg border-b border-white/10 pb-2">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, "")}`}
                  className="flex items-start gap-3 text-white/65 text-sm hover:text-brand-gold transition-colors group"
                  aria-label={`Llamar al ${BUSINESS_INFO.phone}`}
                >
                  <Phone size={16} className="mt-0.5 flex-shrink-0 group-hover:text-brand-gold" />
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-start gap-3 text-white/65 text-sm hover:text-brand-gold transition-colors group"
                  aria-label={`Enviar email a ${BUSINESS_INFO.email}`}
                >
                  <Mail size={16} className="mt-0.5 flex-shrink-0 group-hover:text-brand-gold" />
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/65 text-sm">
                  <MapPin size={16} className="mt-0.5 flex-shrink-0 text-brand-gold" />
                  <span>{BUSINESS_INFO.address}</span>
                </div>
              </li>
              <li>
                <a
                  href="https://maps.app.goo.gl/bYAhQdbdv1tjjMTw9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-brand-gold text-sm font-semibold hover:text-brand-gold-light transition-colors"
                  aria-label="Ver en Google Maps"
                >
                  <MapPin size={14} />
                  Ver en Google Maps →
                </a>
              </li>
            </ul>
          </div>

          {/* ── Col 3: Links ── */}
          <div className="space-y-4">
            <h3 className="font-display text-white font-bold text-lg border-b border-white/10 pb-2">
              Enlaces
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/65 text-sm hover:text-brand-gold transition-colors hover:translate-x-1 inline-block transform duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 4: Hours ── */}
          <div className="space-y-4">
            <h3 className="font-display text-white font-bold text-lg border-b border-white/10 pb-2">
              Horario de atención
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/65 text-sm">
                <Clock size={16} className="mt-0.5 flex-shrink-0 text-brand-gold" />
                <div>
                  <p className="font-semibold text-white/80">Lunes a Sábado</p>
                  <p>8:00 – 20:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-white/65 text-sm">
                <Clock size={16} className="mt-0.5 flex-shrink-0 text-brand-gold" />
                <div>
                  <p className="font-semibold text-white/80">Domingos y festivos</p>
                  <p>Cerrados.</p>
                </div>
              </li>
            </ul>
            {/* WhatsApp CTA */}
            <a
              href={BUSINESS_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-2 px-4 py-2.5 bg-brand-green hover:bg-brand-green-dark text-white text-sm font-bold rounded-lg transition-all duration-200 hover:shadow-md"
              aria-label="Hacer pedido por WhatsApp"
            >
              <MessageCircle size={16} />
              Pedir por WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
          <p className="text-white/40 text-xs">
            © {year} Meda Cali Obrador Artesanal. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacidad" className="text-white/40 text-xs hover:text-brand-gold transition-colors">
              Política de Privacidad
            </Link>
            <span className="text-white/20">·</span>
            <Link href="/terminos" className="text-white/40 text-xs hover:text-brand-gold transition-colors">
              Términos y Condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
