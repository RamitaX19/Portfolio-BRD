export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  name: string;
  category: string;
  madeFor: string;
  description: string;
  isConcept?: boolean;
  desktopImage: ProjectImage;
  mobileImage?: ProjectImage;
}

// Para un boceto, agrega `isConcept: true` y aparece la etiqueta "Boceto".
export const PROJECTS: Project[] = [
  {
    name: "Tenis de Mesa Calamuchita",
    category: "Landing page",
    madeFor: "Hecha para un profesor de tenis de mesa de Córdoba",
    description:
      "Página para promocionar sus clases para todas las edades, con horarios, galería y contacto directo por WhatsApp.",
    desktopImage: {
      src: "/proyectos/tenis-de-mesa-escritorio.png",
      alt: "Landing page de clases de tenis de mesa vista en escritorio",
      width: 1344,
      height: 645,
    },
    mobileImage: {
      src: "/proyectos/tenis-de-mesa-celular.jpeg",
      alt: "Landing page de clases de tenis de mesa vista en celular",
      width: 707,
      height: 1280,
    },
  },
];