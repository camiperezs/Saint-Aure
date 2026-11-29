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
      title: "El trabajo habla solo",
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
      type: "cta",
      eyebrow: "Escribime sin vueltas",
      title: [
        { text: "¿Tenés algo en mente para tu " },
        { text: "cabello", accent: true },
        { text: "?" },
      ],
      description:
        "Contame qué estás buscando y te asesoro sin compromiso para planificar tu próxima cita o evento especial. Elegí por dónde empezar:",
      promptsLabel: "Preguntas frecuentes",
      prompts: [
        {
          label: "¿Me queda un balayage?",
          message:
            "Hola Aure! Quiero saber si un balayage va con mi tono de cabello.",
        },
        {
          label: "Peinado para mi casamiento",
          message:
            "Hola Aure! Me caso pronto y quiero consultar por el peinado de novia y la prueba.",
        },
        {
          label: "¿Venís a Roldán o Baigorria?",
          message: "Hola Aure! Estoy en Roldán, ¿podés venir a domicilio?",
        },
        {
          label: "Quiero pasar a rubio",
          message:
            "Hola Aure! Quiero pasar a total blond, ¿cuántas sesiones necesitaría?",
        },
        {
          label: "Alisado y cuidados",
          message:
            "Hola Aure! Quería consultar por un alisado y los cuidados después.",
        },
      ],
      chat: {
        name: "Saint Aure",
        caption: "Peinados y color · Rosario",
        greeting: "¡Hola! Contame qué tenés en mente y lo vemos juntas ✨",
        sendLabel: "Enviar este mensaje",
      },
    },
  ],
} satisfies Page;
