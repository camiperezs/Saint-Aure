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
      name: "Danna Correa",
      quote:
        "Hace mucho tiempo que elijo a Tomi para mis cambios de looks, que son constantes, pase por todos los colores, largos, y estilos. En todos ellos el supo acompañarme y darle vida a mis deseos! Hasta incluso recuperar y mejorar cosas que el no habia hecho. Además considero que es el nro 1 en Rosario para peinados de fiesta, y soy muy exigente. Siempre recreo a la perfección mis ideas de Pinterest, y hasta hizo versiones mejores, sin dudas el mejor!",
      identity: { type: "initials", value: "DC" },
      rating: 5,
      date: "2026-12-02",
      tags: ["Ambiente · Enérgica y Moderno"],
      featured: true,
      source,
    },
    {
      name: "Candela Sued",
      quote:
        "¡Súper recomendable! Excelente atención desde el primer momento. Se nota la dedicación, la buena onda y el amor por lo que hace. Además de ser una excelente profesional, te hace sentir cómoda, te escucha y te asesora con la mejor predisposición. Un ambiente hermoso, lleno de buena energía y calidez. Sin dudas, volvería una y mil veces. 💗",
      identity: { type: "initials", value: "CS" },
      rating: 5,
      date: "2026-12-02",
      tags: ["Ambiente · Enérgica y Agradable", "Mantenimiento · Impecable"],
      source,
    },
    {
      name: "Tatiana Werner",
      quote:
        "Con toda experiencia que tengo en varios de los mejores peluqueros de rosario realmente Thoom es el mejor lejos 😘😘😘",
      identity: { type: "initials", value: "TW" },
      rating: 5,
      date: "2026-12-02",
      tags: ["Ambiente · Relajante"],
      source,
    },
    {
      name: "Sebastian Matas Ferrari",
      quote:
        "Un gran profesional y deja el pelo divino. Apasionado por lo que hace y sin lugar a dudas favorece al estilo de uno. Se adecúa a las necesidades y te transforma en tu mejor versión. Lo elijo una y mil veces.",
      identity: { type: "initials", value: "SF" },
      rating: 5,
      date: "2026-12-02",
      tags: ["Ambiente · Relajante y Agradable"],
      source,
    },
  ],
};
