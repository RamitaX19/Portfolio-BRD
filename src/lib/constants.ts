export const SITE = {
  name: "ByRamaDev",
  tagline: "Software y soluciones digitales",
  instagramUrl: "https://www.instagram.com/byramadev/",
  whatsappNumber: "5491126364952",
} as const;

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
  "Hola, vi tu web y quiero consultarte por un proyecto.",
)}`;

export const NAV_LINKS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Proceso", href: "#proceso" },
  { label: "Sobre mí", href: "#sobre-mi" },
] as const;
