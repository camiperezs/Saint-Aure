import type { Page } from "@/types/page";
import type { Service } from "@/types/services";
import heroPhoto from "@/assets/images/hero/hero-photo.webp";
import aboutPortrait from "@/assets/images/about/about-portrait.jpg";
import bridalGlam from "@/assets/images/services/bridal-glam.webp";
import balayageArt from "@/assets/images/services/balayage-art.webp";
import eventsGlam from "@/assets/images/services/events-glam.webp";
import colorGlow from "@/assets/images/services/color-glow.webp";
import sleekHair from "@/assets/images/services/sleek-hair.jpg";
import balayageCaramel from "@/assets/images/gallery/balayage-caramel.webp";
import balayageBlond from "@/assets/images/gallery/balayage-blond.webp";
import balayagePearl from "@/assets/images/gallery/balayage-pearl.webp";
import halfUpGlam from "@/assets/images/gallery/half-up-glam.webp";
import balayageBeige from "@/assets/images/gallery/balayage-beige.webp";

const whatsappMessage = "Hola, quiero consultar un turno.";
const hello = "¡Hola, Tomás!";

const services: Service[] = [
  {
    id: "bridal-glam",
    title: "Bridal Glam",
    description:
      "Peinado de novia pensado para acompañarte en uno de los días más importantes de tu vida. Elegancia, duración y un look que se sienta tan especial como vos.",
    image: {
      src: bridalGlam,
      alt: "Novia con peinado recogido y detalles de flores",
    },
    category: "Novias",
    duration: "2–3 hs",
    modality: "Presencial o a domicilio",
    includes:
      "prueba previa, asesoramiento personalizado y peinado el día del evento.",
    actionLabel: "I do! Darling",
  },
  {
    id: "balayage-art",
    title: "Balayage Art",
    description:
      "Luz, dimensión y un balayage hecho con intención. Un resultado elegante que se funde con tu base natural y crece de manera armoniosa.",
    image: {
      src: balayageArt,
      alt: "Melena con balayage rubio miel",
    },
    category: "Iluminación",
    modality: "Presencial",
    includes: "diagnóstico previo y diseño personalizado de color.",
    actionLabel: "Glow me, babe",
  },
  {
    id: "events-glam",
    title: "Events Glam",
    description:
      "Peinados para esas ocasiones donde querés verte divina y sentirte inolvidable. Porque si hay evento, hay momento protagónico.",
    image: {
      src: eventsGlam,
      alt: "Peinado semirrecogido de fiesta",
    },
    category: "Eventos",
    duration: "1–2 hs",
    modality: "Presencial o a domicilio",
    includes: "asesoramiento previo y peinado personalizado según tu estilo.",
    actionLabel: "Steal the Show!",
  },
  {
    id: "color-glow",
    title: "Color & Glow",
    description:
      "Color personalizado para darle nueva vida a tu cabello. Más brillo, más intención y un resultado que hable de vos.",
    image: {
      src: colorGlow,
      alt: "Cabello largo en capas, color cobrizo intenso y brillante, visto de espaldas",
    },
    category: "Color",
    duration: "Desde 60 min",
    modality: "Presencial",
    includes:
      "diagnóstico, elección del tono ideal y asesoramiento de mantenimiento.",
    actionLabel: "Basic? Never",
  },
  {
    id: "sleek-hair",
    title: "Sleek Hair",
    description:
      "Frizz? Not in my world, babe. Que tu vida sea un caos, pero jamás tu pelo. Suavidad que enamora, brillo que hipnotiza y un liso que se convierte en tu nuevo capricho.",
    image: {
      src: sleekHair,
      alt: "Cabello largo, lacio, rubio miel y con brillo, visto de espaldas",
    },
    category: "Alisados",
    duration: "2–4 hs según largo",
    modality: "Presencial",
    includes:
      "diagnóstico previo y recomendación personalizada según tu tipo de cabello.",
    actionLabel: "Too Glam To Frizz!",
  },
];

export const page = {
  hero: {
    eyebrow: "Saint Aure",
    titleLines: [
      [{ text: "Vos ya sos " }, { text: "icónica,", accent: true }],
      [
        { text: "yo me encargo de que se " },
        { text: "note", accent: true },
        { text: "." },
      ],
    ],
    subtitle: "Good hair. Big energy. Main character vibes.",
    description:
      "Quiero que te enamores de tu reflejo, que disfrutes tu glow up y que hagas de cada día tu momento de protagonista.",
    image: {
      src: heroPhoto,
      alt: "Mujer de espaldas con cabello largo ondulado y reflejos caramelo",
    },
    primaryAction: {
      label: "Book your glam",
      whatsapp: { message: whatsappMessage },
    },
    secondaryAction: { label: "Explore my art", href: "#gallery" },
  },

  sections: [
    {
      type: "about",
      eyebrow: "THE ARTIST BEHIND THE MAGIC",
      title: "Hola, soy Tomás.",
      paragraphs: [
        "16 años creando belleza, rompiendo reglas y haciendo de mi locura una forma de arte.",
        "No hago simplemente pelo. Creo versiones de vos que todavía no conocés, pero que vas a amar.",
        "Mucho talento. Mucha pasión. Cada creación, una declaración de identidad.",
      ],
      specialties: services.map((service) => ({
        label: service.title,
        href: `#services-${service.id}`,
      })),
      image: {
        src: aboutPortrait,
        alt: "Tomás de perfil, con el cabello largo, ondas y reflejos dorados",
      },
      steps: [
        {
          title: "Let's talk, babe",
          description:
            "Me contás qué soñás, analizamos tu cabello y encontramos esa versión de vos que merece salir a la luz. Acá no improvisamos, creamos.",
        },
        {
          title: "Luxury, no surprises",
          description:
            "Cada cabello es un universo y cada servicio una experiencia personalizada. Presupuestos claros, asesoramiento real y cero letra chica.",
        },
        {
          title: "Your moment",
          description:
            "En mi espacio, en tu casa o en ese evento. Me encargo de que te sientas tan espectacular como te vas a ver.",
        },
      ],
      quote:
        "No me interesa que encajes en un Estándar de Belleza. Me interesa que seas tu propio Estándar.",
      quoteAccent: "tu propio Estándar",
      quoteAuthor: "Tomás Mooney",
      quoteRole: "Hair Artist & Creative Director. Saint Aure",
    },
    {
      type: "services",
      eyebrow: "The Iconic Five",
      title: "Los más deseados",
      titleAccent: "deseados",
      note: "Cinco especialidades. Una firma inconfundible.",
      services,
    },
    {
      type: "stats",
      eyebrow: "SORRY, NOT SORRY",
      title: "La excelencia no es un capricho. Es mi estándar",
      titleAccent: "Es mi estándar",
      items: [
        {
          value: "16+",
          label: "IN MY GLAM ERA",
          description: "Perfeccionando mi arte. Alimentando mi obsesión.",
        },
        {
          value: "∞",
          label: "I DO IT ALL",
          description:
            "Color, cortes, tratamientos, peinados. You name it, I do it.",
        },
        {
          value: "3",
          label: "GLAM EVERYWHERE",
          description:
            "Rosario, Roldán y Baigorria. Una misma firma, estés donde estés.",
        },
      ],
    },
    {
      type: "gallery",
      variant: "mosaic",
      eyebrow: "Portfolio",
      title: "Good hair. Big Energy. Cero Casualidad",
      lightbox: true,
      images: [
        {
          image: {
            src: balayageCaramel,
            alt: "Cabello largo castaño con ondas y reflejos caramelo, visto desde atrás",
          },
          category: "Balayage Caramel",
          title: "Color Tridimensional",
        },
        {
          image: {
            src: balayageBlond,
            alt: "Cabello largo rubio con balayage y ondas suaves, visto desde atrás",
          },
          category: "Balayage Blond",
          title: "Expensive Blonde",
        },
        {
          image: {
            src: balayagePearl,
            alt: "Cabello rubio perla con balayage y ondas, visto desde atrás",
          },
          category: "Balayage Pearl",
          title: "Blonde Ambition",
        },
        {
          image: {
            src: halfUpGlam,
            alt: "Cabello castaño largo con ondas y rodete alto, visto desde atrás",
          },
          category: "Half Up Glam",
          title: "Semi-recogido romántico",
        },
        {
          image: {
            src: balayageBeige,
            alt: "Cabello largo con balayage rubio arena y ondas, visto desde atrás",
          },
          category: "Balayage Beige",
          title: "Rubio arena y contraste",
        },
      ],
      action: {
        label: "Ver más en Instagram",
        href: "https://www.instagram.com/saintaure.ros/?hl=es",
        target: "_blank",
        rel: "noopener noreferrer",
      },
      handle: "@saintaure.ros",
    },
    {
      type: "testimonials",
      variant: "bento",
      eyebrow: "YES, I'M THAT GOOD",
      title: "Mi ego tiene pruebas de respaldo",
      titleAccent: "ego",
      summary: {
        rating: 5,
        count: "14+",
        label: "opiniones",
        action: {
          label: "Ver en Google",
          icon: "arrow-right",
          iconPosition: "end",
          href: "https://search.google.com/local/reviews?placeid=ChIJX1wf2Jart5URj7YMBidzhHY",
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
          source: { label: "Google" },
        },
        {
          name: "Candela Sued",
          quote:
            "¡Súper recomendable! Excelente atención desde el primer momento. Se nota la dedicación, la buena onda y el amor por lo que hace. Además de ser una excelente profesional, te hace sentir cómoda, te escucha y te asesora con la mejor predisposición. Un ambiente hermoso, lleno de buena energía y calidez. Sin dudas, volvería una y mil veces. 💗",
          identity: { type: "initials", value: "CS" },
          rating: 5,
          date: "2026-12-02",
          tags: [
            "Ambiente · Enérgica y Agradable",
            "Mantenimiento · Impecable",
          ],
          source: { label: "Google" },
        },
        {
          name: "Tatiana Werner",
          quote:
            "Con toda experiencia que tengo en varios de los mejores peluqueros de rosario realmente Thoom es el mejor lejos 😘😘😘",
          identity: { type: "initials", value: "TW" },
          rating: 5,
          date: "2026-12-02",
          tags: ["Ambiente · Relajante"],
          source: { label: "Google" },
        },
        {
          name: "Sebastian Matas Ferrari",
          quote:
            "Un gran profesional y deja el pelo divino. Apasionado por lo que hace y sin lugar a dudas favorece al estilo de uno. Se adecúa a las necesidades y te transforma en tu mejor versión. Lo elijo una y mil veces.",
          identity: { type: "initials", value: "SF" },
          rating: 5,
          date: "2026-12-02",
          tags: ["Ambiente · Relajante y Agradable"],
          source: { label: "Google" },
        },
      ],
    },
    {
      type: "cta",
      eyebrow: "DON'T BE SHY",
      title: [
        { text: "Vos y yo tenemos " },
        { text: "algo pendiente", accent: true },
      ],
      description:
        "Contame qué tenés en mente. Un cambio sutil o una transformación dramática. Es momento de dejar Pinterest y hacerlo realidad.",
      promptsLabel: "Preguntas frecuentes",
      prompts: [
        {
          label: "Necesito un glow up",
          message: `${hello} Necesito un cambio de look, pero todavía no sé bien qué hacerme. ¿Me asesorás?`,
        },
        {
          label: "Blonde era",
          message: `${hello} Quiero entrar en mi blonde era. ¿Podemos ver qué rubio sería ideal para mí?`,
        },
        {
          label: "Balayage, please",
          message: `${hello} Estoy obsesionada con tus balayages. Quiero saber cuál quedaría mejor en mi pelo.`,
        },
        {
          label: "Bride to be",
          message: `${hello} Me caso y quiero que te encargues de mi peinado. ¿Me contás cómo trabajás con novias?`,
        },
        {
          label: "Tengo un evento, babe",
          message: `${hello} Tengo un evento y necesito un peinado espectacular. ¿Tenés disponibilidad?`,
        },
        {
          label: "Frizz? No, thanks",
          message: `${hello} Quiero despedirme del frizz. ¿Qué alisado o tratamiento me recomendás?`,
        },
        {
          label: "Mi pelo pide auxilio",
          message: `${hello} Mi pelo necesita un rescate urgente. ¿Podemos hacer un diagnóstico y ver qué tratamiento necesita?`,
        },
        {
          label: "New Hair, New Me",
          message: `${hello} Tengo ganas de cambiar mi corte o mi color. Quiero que me ayudes a encontrar mi próximo look.`,
        },
        {
          label: "Glam a domicilio",
          message: `${hello} Quería consultar por tus servicios a domicilio, disponibilidad y presupuesto.`,
        },
        {
          label: "Quiero mi turno",
          message: `${hello} Quiero reservar un turno con vos. ¿Qué disponibilidad tenés?`,
        },
      ],
      chat: {
        name: "Saint Aure",
        caption: "Good hair starts with a little conversation",
        sendLabel: "Do your magic",
      },
    },
  ],
} satisfies Page;
