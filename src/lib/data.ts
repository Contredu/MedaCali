// ============================================================
// Meda Cali — Product & Site Data
// Source of truth for all static content.
// When Supabase is integrated, this becomes the fallback/mock.
// ============================================================

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  priceUnit: string; // e.g. "docena", "unidad", "porción"
  category: string;
  badge?: string;
  badgeColor?: string;
  imageSrc: string;
  imageAlt: string;
  featured: boolean;
  available: boolean;
  frozen: boolean; // producto congelado disponible
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export const CATEGORIES: Category[] = [
  { id: "panaderia",   name: "Panadería",   slug: "panaderia",   description: "Panes artesanales colombianos recién horneados", icon: "🍞" },
  { id: "arepas",      name: "Arepas",      slug: "arepas",      description: "Arepas de maíz 100% naturales",                  icon: "🌽" },
  { id: "reposteria",  name: "Repostería",  slug: "reposteria",  description: "Milhojas, postres y dulces artesanales",          icon: "🎂" },
  { id: "fritos",      name: "Fritos",      slug: "fritos",      description: "Tequeños, empanadas y snacks crujientes",         icon: "🧀" },
  { id: "bebidas",     name: "Bebidas",     slug: "bebidas",     description: "Bebidas tradicionales colombianas",              icon: "☕" },
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    slug: "tequenos-queso",
    name: "Tequeños de Queso",
    description: "Crujientes por fuera, cremosos por dentro. El snack favorito de todos.",
    price: 9.50,
    priceUnit: "docena",
    category: "fritos",
    badge: "Más vendido",
    badgeColor: "bg-brand-green text-white",
    imageSrc: "/images/products/tequenos.jpg",
    imageAlt: "Tequeños de queso colombianos crujientes",
    featured: true,
    available: true,
    frozen: true,
  },
  {
    id: "2",
    slug: "arepas-de-choclo",
    name: "Arepas de Choclo",
    description: "Dulces, suaves y tradicionales. Sabor 100% colombiano.",
    price: 2.20,
    priceUnit: "unidad",
    category: "arepas",
    badge: "Hecho en casa",
    badgeColor: "bg-brand-gold text-white",
    imageSrc: "/images/products/arepas-choclo.jpg",
    imageAlt: "Arepas de choclo colombianas recién hechas",
    featured: true,
    available: true,
    frozen: false,
  },
  {
    id: "3",
    slug: "milhojas",
    name: "Milhojas",
    description: "Hojaldre crujiente con arequipe y crema. Irresistible.",
    price: 3.80,
    priceUnit: "porción",
    category: "reposteria",
    badge: "Repostería",
    badgeColor: "bg-colombia-red text-white",
    imageSrc: "/images/products/milhojas.jpg",
    imageAlt: "Milhojas colombianas con arequipe y crema",
    featured: true,
    available: true,
    frozen: false,
  },
  {
    id: "4",
    slug: "pan-de-bono",
    name: "Pan de Bono",
    description: "Pan de queso esponjoso con la receta original del Valle del Cauca.",
    price: 1.80,
    priceUnit: "unidad",
    category: "panaderia",
    badge: "Tradicional",
    badgeColor: "bg-brand-brown text-white",
    imageSrc: "/images/products/pan-de-bono.jpg",
    imageAlt: "Pan de bono colombiano recién horneado",
    featured: false,
    available: true,
    frozen: true,
  },
  {
    id: "5",
    slug: "empanadas-colombianas",
    name: "Empanadas Colombianas",
    description: "Rellenas de carne o pollo con papa. Doradas al horno.",
    price: 2.50,
    priceUnit: "unidad",
    category: "fritos",
    badge: undefined,
    badgeColor: undefined,
    imageSrc: "/images/products/empanadas.jpg",
    imageAlt: "Empanadas colombianas de carne y pollo",
    featured: false,
    available: true,
    frozen: true,
  },
  {
    id: "6",
    slug: "arepas-boyacenses",
    name: "Arepas Boyacenses",
    description: "Grandes, suaves y doradas. Perfectas para el desayuno.",
    price: 2.80,
    priceUnit: "unidad",
    category: "arepas",
    badge: undefined,
    badgeColor: undefined,
    imageSrc: "/images/products/arepas-boyacenses.jpg",
    imageAlt: "Arepas boyacenses grandes y doradas",
    featured: false,
    available: true,
    frozen: true,
  },
];

export const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.featured);

// ============================================================
// Contact & Business Info
// ============================================================
export const BUSINESS_INFO = {
  name: "Meda Cali",
  tagline: "Obrador Profesional y Maestro Panadero",
  description:
    "Panadería artesanal colombiana con las mejores recetas tradicionales. Productos frescos y congelados para disfrutar en casa o en tu negocio.",
  phone: "+34 600 000 000",
  email: "medacali@gmail.com",
  address: "Calle Alpujarras 36, 28915 Leganes-Madrid",
  whatsappLink: "https://wa.me/34600000000?text=Hola%20Meda%20Cali%2C%20me%20gustar%C3%ADa%20hacer%20un%20pedido",
  catalogLink: "/catalogo",
  b2bLink: "/venta-mayorista",
  hours: {
    weekdays: "Lunes a Sábado: 8:00 – 20:00",
    weekends: "Domingos y festivos: 9:00 – 14:00",
  },
  social: {
    instagram: "https://www.instagram.com/medacali",
    facebook: "https://www.facebook.com/medacali",
    whatsapp: "https://wa.me/34600000000",
  },
} as const;

export const NAV_LINKS = [
  { label: "Inicio",          href: "/" },
  { label: "Catálogo",        href: "/catalogo",         hasDropdown: true },
  { label: "Venta al Mayor",  href: "/venta-mayorista" },
  { label: "Sobre Nosotros",  href: "/nosotros" },
  { label: "Contacto",        href: "/contacto" },
] as const;

export const CATALOG_DROPDOWN = [
  { label: "🧀 Tequeños & Fritos", href: "/catalogo?categoria=fritos" },
  { label: "🌽 Arepas",            href: "/catalogo?categoria=arepas" },
  { label: "🍞 Panadería",         href: "/catalogo?categoria=panaderia" },
  { label: "🎂 Repostería",        href: "/catalogo?categoria=reposteria" },
  { label: "Ver todo el catálogo", href: "/catalogo" },
] as const;
