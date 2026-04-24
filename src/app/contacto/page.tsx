import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/ui/SocialIcons";
import { BUSINESS_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta con Meda Cali para hacer tu pedido, resolver dudas o conocer más sobre nuestros productos. WhatsApp, email y visítanos en Madrid.",
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <div className="bg-brand-dark text-white py-14 lg:py-20 text-center relative">
          <div className="absolute top-0 left-0 right-0 h-1 flex">
            <div className="flex-1 bg-colombia-yellow" /><div className="flex-1 bg-colombia-blue" /><div className="flex-1 bg-colombia-red" />
          </div>
          <div className="max-w-2xl mx-auto px-4 sm:px-6 space-y-3">
            <p className="text-brand-gold font-bold text-sm uppercase tracking-widest">Meda Cali</p>
            <h1 className="font-display font-black text-4xl lg:text-6xl text-white">Contáctanos</h1>
            <p className="text-white/60 text-base">
              Estamos aquí para ayudarte. ¡Haz tu pedido o consúltanos sin compromiso!
            </p>
          </div>
        </div>

        {/* Contact Section */}
        <section className="py-16 lg:py-24 bg-brand-cream" aria-label="Información de contacto">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

              {/* Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="font-display font-black text-brand-dark text-2xl lg:text-3xl mb-6">
                    Información de contacto
                  </h2>
                  <ul className="space-y-5">
                    <li>
                      <a href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, "")}`} className="flex items-center gap-4 group">
                        <div className="w-11 h-11 rounded-xl bg-brand-gold/15 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-gold transition-colors">
                          <Phone size={18} className="text-brand-gold group-hover:text-white transition-colors" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-brand-brown/60 uppercase tracking-wider">Teléfono</p>
                          <p className="font-semibold text-brand-dark">{BUSINESS_INFO.phone}</p>
                        </div>
                      </a>
                    </li>
                    <li>
                      <a href={`mailto:${BUSINESS_INFO.email}`} className="flex items-center gap-4 group">
                        <div className="w-11 h-11 rounded-xl bg-brand-gold/15 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-gold transition-colors">
                          <Mail size={18} className="text-brand-gold group-hover:text-white transition-colors" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-brand-brown/60 uppercase tracking-wider">Email</p>
                          <p className="font-semibold text-brand-dark">{BUSINESS_INFO.email}</p>
                        </div>
                      </a>
                    </li>
                    <li>
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-xl bg-brand-gold/15 flex items-center justify-center flex-shrink-0">
                          <MapPin size={18} className="text-brand-gold" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-brand-brown/60 uppercase tracking-wider">Dirección</p>
                          <p className="font-semibold text-brand-dark">{BUSINESS_INFO.address}</p>
                          <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-brand-gold text-sm font-semibold hover:underline">
                            Ver en Google Maps →
                          </a>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-xl bg-brand-gold/15 flex items-center justify-center flex-shrink-0">
                          <Clock size={18} className="text-brand-gold" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-brand-brown/60 uppercase tracking-wider">Horario</p>
                          <p className="font-semibold text-brand-dark">{BUSINESS_INFO.hours.weekdays}</p>
                          <p className="text-brand-brown/75 text-sm">{BUSINESS_INFO.hours.weekends}</p>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>

                {/* Social */}
                <div>
                  <h3 className="font-display font-bold text-brand-dark text-lg mb-4">Síguenos</h3>
                  <div className="flex gap-3">
                    <a href={BUSINESS_INFO.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                      className="w-11 h-11 rounded-xl bg-brand-dark flex items-center justify-center text-white hover:bg-brand-gold transition-colors">
                      <InstagramIcon size={18} />
                    </a>
                    <a href={BUSINESS_INFO.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                      className="w-11 h-11 rounded-xl bg-brand-dark flex items-center justify-center text-white hover:bg-brand-gold transition-colors">
                      <FacebookIcon size={18} />
                    </a>
                    <a href={BUSINESS_INFO.social.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                      className="w-11 h-11 rounded-xl bg-brand-green flex items-center justify-center text-white hover:bg-brand-green-dark transition-colors">
                      <MessageCircle size={18} />
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA Card */}
              <div className="space-y-5">
                <div className="bg-brand-dark rounded-3xl p-8 lg:p-10 text-white space-y-5">
                  <div className="w-14 h-14 rounded-2xl bg-brand-green/20 border border-brand-green/30 flex items-center justify-center">
                    <MessageCircle size={26} className="text-brand-green" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-2xl lg:text-3xl mb-2">¿Quieres hacer un pedido?</h2>
                    <p className="text-white/65 text-base leading-relaxed">
                      La forma más rápida de contactarnos es por WhatsApp. Cuéntanos qué necesitas y te respondemos enseguida.
                    </p>
                  </div>
                  <a
                    href={BUSINESS_INFO.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="contact-whatsapp-cta"
                    className="inline-flex items-center gap-3 w-full justify-center py-4 bg-brand-green hover:bg-brand-green-dark text-white font-bold text-base rounded-xl transition-all duration-200 hover:shadow-lg"
                    aria-label="Hacer pedido por WhatsApp"
                  >
                    <MessageCircle size={20} />
                    Escribirnos por WhatsApp
                  </a>
                  <p className="text-white/40 text-xs text-center">
                    Respondemos en horario de atención al cliente.
                  </p>
                </div>

                {/* Email card */}
                <div className="bg-white rounded-2xl p-6 border border-brand-cream-2 space-y-3">
                  <h3 className="font-display font-bold text-brand-dark text-lg">Escríbenos un email</h3>
                  <p className="text-brand-brown/70 text-sm">¿Tienes dudas o consultas? Escríbenos y te responderemos en menos de 24 horas.</p>
                  <a href={`mailto:${BUSINESS_INFO.email}`}
                    className="inline-flex items-center gap-2 text-brand-gold font-bold hover:underline text-sm">
                    <Mail size={15} />
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
