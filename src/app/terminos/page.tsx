import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description: "Términos y condiciones de uso del sitio web de Meda Cali.",
  alternates: { canonical: "/terminos" },
  robots: { index: false, follow: false },
};

export default function TerminosPage() {
  return (
    <>
      <Navbar />
      <main className="py-16 lg:py-24 bg-brand-cream min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h1 className="font-display font-black text-brand-dark text-3xl lg:text-4xl mb-8">Términos y Condiciones</h1>
          <div className="space-y-6 text-brand-brown/80">
            <p className="text-sm text-brand-brown/60">Última actualización: Abril 2025</p>
            <section>
              <h2 className="font-display font-bold text-brand-dark text-xl mb-3">1. Uso del sitio</h2>
              <p>El acceso y uso de este sitio web está sujeto a los presentes términos y condiciones. Al acceder al mismo, usted acepta cumplirlos.</p>
            </section>
            <section>
              <h2 className="font-display font-bold text-brand-dark text-xl mb-3">2. Pedidos</h2>
              <p>Los pedidos realizados a través de WhatsApp o formulario de contacto están sujetos a disponibilidad. Meda Cali se reserva el derecho de rechazar pedidos en casos justificados.</p>
            </section>
            <section>
              <h2 className="font-display font-bold text-brand-dark text-xl mb-3">3. Precios</h2>
              <p>Los precios mostrados en el sitio web son orientativos y pueden cambiar sin previo aviso. El precio definitivo se confirma en el momento del pedido.</p>
            </section>
            <section>
              <h2 className="font-display font-bold text-brand-dark text-xl mb-3">4. Propiedad intelectual</h2>
              <p>Todos los contenidos del sitio web (textos, imágenes, logotipos) son propiedad de Meda Cali y están protegidos por las leyes de propiedad intelectual.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
