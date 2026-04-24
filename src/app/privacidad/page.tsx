import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: "Política de privacidad de Meda Cali. Información sobre cómo tratamos tus datos personales.",
  alternates: { canonical: "/privacidad" },
  robots: { index: false, follow: false },
};

export default function PrivacidadPage() {
  return (
    <>
      <Navbar />
      <main className="py-16 lg:py-24 bg-brand-cream min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h1 className="font-display font-black text-brand-dark text-3xl lg:text-4xl mb-8">Política de Privacidad</h1>
          <div className="prose prose-brand max-w-none space-y-6 text-brand-brown/80">
            <p className="text-sm text-brand-brown/60">Última actualización: Abril 2025</p>
            <section>
              <h2 className="font-display font-bold text-brand-dark text-xl mb-3">1. Responsable del tratamiento</h2>
              <p>Meda Cali es responsable del tratamiento de los datos personales que usted nos proporciona a través de este sitio web o por otros medios de comunicación.</p>
            </section>
            <section>
              <h2 className="font-display font-bold text-brand-dark text-xl mb-3">2. Datos que recopilamos</h2>
              <p>Recopilamos los datos que usted nos proporciona voluntariamente cuando realiza un pedido o se pone en contacto con nosotros: nombre, teléfono, dirección de entrega y email.</p>
            </section>
            <section>
              <h2 className="font-display font-bold text-brand-dark text-xl mb-3">3. Finalidad del tratamiento</h2>
              <p>Sus datos se utilizan exclusivamente para gestionar sus pedidos, responder a sus consultas y, si así lo desea, enviarle información sobre nuestros productos.</p>
            </section>
            <section>
              <h2 className="font-display font-bold text-brand-dark text-xl mb-3">4. Contacto</h2>
              <p>Para ejercer sus derechos de acceso, rectificación, cancelación u oposición, puede contactarnos en: <a href="mailto:hola@medacali.com" className="text-brand-gold hover:underline">hola@medacali.com</a></p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
