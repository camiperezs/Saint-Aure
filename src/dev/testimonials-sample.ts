import type { Testimonials } from "@/types/testimonials";

const source = { label: "Google" };

export const testimonialsSample: Testimonials = {
  type: "testimonials",
  variant: "bento",
  eyebrow: "Opiniones",
  title: "Lo que dicen de mi trabajo",
  titleAccent: "mi trabajo",
  summary: {
    rating: 5,
    count: "14+",
    label: "opiniones",
    action: {
      label: "Ver en Google",
      href: "https://www.google.com",
      target: "_blank",
      rel: "noopener noreferrer",
    },
  },
  items: [
    {
      name: "Nombre de ejemplo",
      quote:
        "Texto de ejemplo para la opinión destacada. Es la más larga de la grilla y ocupa dos filas en pantallas anchas, así que sirve para probar cómo se acomoda un párrafo extenso dentro de la tarjeta grande.",
      identity: { type: "initials", value: "NE" },
      rating: 5,
      date: "2026-12-02",
      tags: ["Ambiente · Relajante"],
      featured: true,
      source,
    },
    {
      name: "Otra persona",
      quote:
        "Texto de ejemplo de longitud media para la tarjeta ancha, con una o dos frases que permiten ver el salto de línea.",
      identity: { type: "initials", value: "OP" },
      rating: 5,
      date: "2026-12-02",
      tags: ["Ambiente · Agradable", "Mantenimiento · Impecable"],
      source,
    },
    {
      name: "Tercera persona",
      quote: "Texto de ejemplo corto.",
      identity: { type: "initials", value: "TP" },
      rating: 5,
      date: "2026-12-02",
      source,
    },
    {
      name: "Cuarta persona",
      quote: "Otro texto de ejemplo, también breve.",
      identity: { type: "initials", value: "CP" },
      rating: 5,
      date: "2026-12-02",
      source,
    },
  ],
};
