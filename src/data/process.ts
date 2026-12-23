export interface ProcessStep {
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Primera charla",
    description:
      "Conversamos sobre tu proyecto, tus objetivos y a quién querés llegar, para definir qué necesitás realmente.",
  },
  {
    title: "Propuesta y acuerdo",
    description:
      "Te presento una propuesta con alcance, plazos y presupuesto. Se acuerda un adelanto del 50% para reservar el proyecto y empezar a trabajar.",
  },
  {
    title: "Planificación",
    description:
      "Definimos la estructura, las funciones, el diseño y los tiempos de entrega. Lo revisás y lo aprobás antes de avanzar.",
  },
  {
    title: "Diseño",
    description:
      "Diseño la apariencia y la navegación para que sea clara, profesional y cómoda de usar en cualquier dispositivo.",
  },
  {
    title: "Desarrollo",
    description:
      "Convierto el diseño aprobado en una solución funcional, cuidando cada detalle de funciones y estilo visual.",
  },
  {
    title: "Pruebas y lanzamiento",
    description:
      "Pruebo que todo funcione bien, ajusto los últimos detalles y publico el proyecto listo para usarse.",
  },
  {
    title: "Soporte posterior",
    description:
      "Después del lanzamiento puedo acompañarte con ajustes y mantenimiento, si lo necesitás. Cuando termina el proyecto, empieza una relación a largo plazo.",
  },
];