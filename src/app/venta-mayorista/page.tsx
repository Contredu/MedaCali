import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Briefcase, Package, Truck, PhoneCall, CheckCircle, ArrowRight, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Venta al Mayor — B2B",
  description:
    "¿Tienes un restaurante, cafetería o tienda? Meda Cali ofrece productos artesanales colombianos en cantidad para negocios. Solicita nuestro catálogo B2B.",
  alternates: { canonical: "/venta-mayorista" },
};

const BENEFITS = [
  { icon: Package,    label: "Productos congelados",   desc: "Listos para usar cuando los necesites." },
  { icon: Truck,      label: "Distribución local",     desc: "Entrega en Madrid y zonas cercanas." },
  { icon: CheckCircle, label: "Calidad garantizada",   desc: "Los mismos estándares en cada pedido." },
  { icon: PhoneCall,  label: "Atención personalizada", desc: "Un asesor dedicado para tu negocio." },
];

const CLIENTS = [
  "Restaurantes colombianos",
  "Cafeterías y bares",
  "Tiendas de productos latinos",
  "Caterings y eventos",
  "Supermercados étnicos",
  "Panaderías distribuidoras",
];

export default function VentaMayoristaPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <div className="bg-brand-dark text-white py-14 lg:py-20 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 flex">
            <div className="flex-1 bg-colombia-yellow" /><div className="flex-1 bg-colombia-blue" /><div className="flex-1 bg-colombia-red" />
          </div>
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(ellipse_at_center,_#C9962A_0%,_transparent_70%)]" />
          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-gold/20 border border-brand-gold/30 rounded-full text-brand-gold text-xs font-bold tracking-wider uppercase mb-2">
              <Briefcase size={13} />
              Para empresas y negocios
            </div>
            <h1 className="font-display font-black text-4xl lg:text-6xl text-white">
              Venta al Mayor
            </h1>
            <p className="text-white/60 text-base lg:text-lg max-w-xl mx-auto">
              Somos tu proveedor de confianza para productos artesanales colombianos. Calidad, cantidad y precio para tu negocio.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <a href={BUSINESS_INFO.whatsappLink} target="_blank" rel="noopener noreferrer"
                className="btn-primary px-7 py-3.5">
                <MessageCircle size={16} />
                Solicitar catálogo B2B
              </a>
              <a href={`mailto:${BUSINESS_INFO.email}`}
                className="btn-outline-gold border-white/30 text-white hover:border-brand-gold px-7 py-3.5">
                Escribirnos por email
              </a>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <section className="py-14 lg:py-20 bg-brand-cream" aria-label="Ventajas para negocios">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 space-y-3">
              <p className="section-label justify-center"><span>¿Por qué elegirnos?</span></p>
              <h2 className="font-display font-black text-brand-dark text-3xl lg:text-4xl">
                Todo lo que tu negocio necesita
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {BENEFITS.map(({ icon: Icon, label, desc }) => (
                <div key={label} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-card transition-shadow duration-300 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center mx-auto">
                    <Icon size={22} className="text-brand-gold" />
                  </div>
                  <h3 className="font-display font-bold text-brand-dark text-base">{label}</h3>
                  <p className="text-brand-brown/70 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who we serve */}
        <section className="py-14 lg:py-20 bg-white" aria-label="Clientes que atendemos">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="section-label"><span>Nuestros clientes</span></p>
                <h2 className="font-display font-black text-brand-dark text-3xl lg:text-4xl">
                  ¿Qué tipo de<br />
                  <span className="text-gradient-gold">negocios atendemos?</span>
                </h2>
                <ul className="space-y-3">
                  {CLIENTS.map((client) => (
                    <li key={client} className="flex items-center gap-3 text-brand-brown/80">
                      <CheckCircle size={18} className="text-brand-gold flex-shrink-0" />
                      <span className="font-medium">{client}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* CTA Box */}
              <div className="bg-brand-dark rounded-3xl p-8 lg:p-10 text-white space-y-5">
                <h3 className="font-display font-bold text-2xl lg:text-3xl">¿Listo para empezar?</h3>
                <p className="text-white/65 leading-relaxed">
                  Contáctanos hoy mismo y cuéntanos sobre tu negocio. Preparamos una propuesta personalizada con los productos y precios que necesitas.
                </p>
                <ul className="space-y-2 text-sm text-white/75">
                  <li className="flex items-center gap-2"><CheckCircle size={14} className="text-brand-green" /> Sin compromiso de compra mínima</li>
                  <li className="flex items-center gap-2"><CheckCircle size={14} className="text-brand-green" /> Muestras disponibles</li>
                  <li className="flex items-center gap-2"><CheckCircle size={14} className="text-brand-green" /> Precios especiales por volumen</li>
                </ul>
                <a href={BUSINESS_INFO.whatsappLink} target="_blank" rel="noopener noreferrer"
                  id="b2b-whatsapp-cta"
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-brand-green hover:bg-brand-green-dark text-white font-bold rounded-xl transition-all duration-200 hover:shadow-lg">
                  <MessageCircle size={18} />
                  Consultar por WhatsApp
                </a>
                <a href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-center justify-center gap-2 w-full py-3 border border-white/20 text-white/80 hover:text-white text-sm rounded-xl transition-colors">
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
