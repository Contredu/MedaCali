import { Truck, Snowflake, ShieldCheck, MessageCircle } from "lucide-react";

const FEATURES = [
  {
    icon: Truck,
    title: "Entrega local",
    description: "En Madrid y zonas cercanas",
    color: "text-brand-gold",
    bg: "bg-brand-gold/10",
  },
  {
    icon: Snowflake,
    title: "Congelados disponibles",
    description: "Productos listos para congelar",
    color: "text-colombia-blue",
    bg: "bg-colombia-blue/10",
  },
  {
    icon: ShieldCheck,
    title: "Calidad garantizada",
    description: "En cada producto",
    color: "text-brand-green",
    bg: "bg-brand-green/10",
  },
  {
    icon: MessageCircle,
    title: "Pedidos por WhatsApp",
    description: "Fácil y rápido",
    color: "text-brand-brown",
    bg: "bg-brand-brown/10",
  },
];

export default function FeatureStrip() {
  return (
    <section
      aria-label="Nuestras ventajas"
      className="border-t border-brand-cream-2 bg-white py-8 lg:py-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {FEATURES.map(({ icon: Icon, title, description, color, bg }) => (
            <div
              key={title}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-3 text-center sm:text-left group"
            >
              <div
                className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon size={20} className={color} />
              </div>
              <div>
                <p className="font-bold text-brand-dark text-sm lg:text-base leading-tight">
                  {title}
                </p>
                <p className="text-brand-brown/65 text-xs lg:text-sm mt-0.5">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
