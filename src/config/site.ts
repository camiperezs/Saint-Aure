import type { SiteConfig } from "@/types/site";

const description =
  "Peinados para novias, balayage, colorimetría y alisados en Rosario, Roldán y Baigorria. 16 años creando belleza, atención presencial y a domicilio.";

export const site: SiteConfig = {
  name: "Saint Aure",
  url: "https://saint-aure.com.ar",
  locale: "es-AR",

  logo: {
    src: "/brand/logo.webp",
    alt: "Saint Aure",
    width: 256,
    height: 256,
  },

  seo: {
    title: "Saint Aure — Peinados y color en Rosario, Roldán y Baigorria",
    description,
    robots: "noindex, nofollow",
    image: {
      src: "/brand/og-cover.jpg",
      alt: "Cabello castaño con balayage caramelo trabajado en Saint Aure",
    },
  },

  business: {
    type: "ProfessionalService",
    description,
    telephone: "+54 9 341 360-3419",
    whatsapp: "+54 9 341 360-3419",
    areaServed: ["Rosario", "Roldán", "Baigorria"],
    address: {
      city: "Rosario",
      region: "Santa Fe",
      postalCode: "S2000",
      country: "AR",
    },
  },

  analytics: {
    provider: "google-analytics",
    measurementId: "G-4V3LZZ831L",
    privacyPolicyUrl: "/legal/privacy",
  },

  appearance: {
    defaultTheme: "dark",
    preset: "elegant",

    colors: {
      primary: {
        50: "#fdf8ef",
        100: "#f9edda",
        200: "#f2d9b2",
        300: "#e9c48a",
        400: "#d4aa6a",
        500: "#c5a477",
        600: "#8f6726",
        700: "#836136",
        800: "#6b4e23",
        900: "#4f3a18",
        950: "#2c200e",
      },

      secondary: {
        50: "#faf6f0",
        100: "#f5ecdf",
        200: "#ead9bf",
        300: "#dfc9a0",
        400: "#d4b880",
        500: "#c8a267",
        600: "#a98050",
        700: "#856039",
        800: "#624427",
        900: "#482f18",
        950: "#281a0c",
      },

      neutral: {
        0: "#faeedd",
        50: "#f5e5d0",
        100: "#efdcc4",
        200: "#d6bd9b",
        300: "#bfa583",
        400: "#a89582",
        500: "#8c7a69",
        600: "#6e5e50",
        700: "#4f3e33",
        800: "#2c2927",
        900: "#1a1715",
        950: "#0b0908",
      },

      ivory: {
        0: "#ffffff",
        50: "#f7f3ec",
        100: "#ede6db",
        200: "#d8c8b3",
        300: "#bdae99",
        400: "#a39683",
        500: "#857867",
        600: "#6a5d50",
        700: "#51463c",
        800: "#3a322b",
        900: "#241e19",
        950: "#14100d",
      },

      gallery: {
        0: "#fcfcfb",
        50: "#f9f8f6",
        100: "#f4f3f0",
        200: "#e5e2dd",
        300: "#cfccc6",
        400: "#a9a6a0",
        500: "#83817d",
        600: "#62615e",
        700: "#4a4947",
        800: "#2f2e2d",
        900: "#171717",
        950: "#0c0c0c",
      },
    },

    typography: {
      body: '"DM Sans", sans-serif',
      heading: {
        family: '"Playfair Display", serif',
        weight: 400,
        tracking: "tighter",
      },
      eyebrow: "uppercase",
      fonts: [
        {
          family: "Playfair Display",
          src: "/fonts/playfair-display-variable.woff2",
          weight: 400,
        },
        {
          family: "Playfair Display",
          src: "/fonts/playfair-display-variable.woff2",
          weight: 500,
        },
        {
          family: "DM Sans",
          src: "/fonts/dm-sans-variable.woff2",
          weight: 400,
        },
        {
          family: "DM Sans",
          src: "/fonts/dm-sans-variable.woff2",
          weight: 500,
        },
        {
          family: "DM Sans",
          src: "/fonts/dm-sans-variable.woff2",
          weight: 600,
        },
      ],
    },

    shape: {
      cards: "sm",
      media: "xs",
      buttons: "sm",
      badges: "xs",
    },
    surfaces: { cards: "border" },
    icons: { stroke: "thin" },
    density: "airy",
  },

  labels: {
    skipToContent: "Ir al contenido",
    mainNavigation: "Navegación principal",
    socialLinks: "Redes sociales",
    menu: "Menú",
    themeToggle: "Tema oscuro",
    services: {
      featured: "Destacado",
      priceFrom: "Desde",
      priceOnRequest: "Precio a consultar",
      previous: "Servicio anterior",
      next: "Servicio siguiente",
      toConfirm: "A confirmar",
      view: "Ver {title}",
      consult: "Consultar {title} por WhatsApp",
      duration: "Duración",
      modality: "Modalidad",
      includes: "Incluye",
    },
    testimonials: {
      previous: "Testimonio anterior",
      next: "Testimonio siguiente",
      rating: "Valoración: {rating} de 5",
    },
    contact: {
      required: "(obligatorio)",
      sending: "Enviando…",
      whatsapp: "Escribime por WhatsApp",
    },
    gallery: {
      open: "Ampliar imagen",
      view: "Ver",
      close: "Cerrar",
      previous: "Imagen anterior",
      next: "Imagen siguiente",
    },
    pricing: {
      featured: "Recomendado",
      features: "Incluye",
    },
    video: {
      play: "Reproducir video",
    },
    location: {
      address: "Dirección",
      hours: "Horarios",
      loadMap: "Cargar mapa",
      mapTitle: "Mapa de ubicación",
    },
    thankYou: {
      title: "¡Gracias por escribirme!",
      description: "Recibí tu mensaje y te respondo a la brevedad.",
      back: "Volver al inicio",
    },
    notFound: {
      title: "Página no encontrada",
      description: "La página que buscás no existe o fue movida.",
      back: "Volver al inicio",
    },
    consent: {
      region: "Aviso de cookies",
      message:
        "Usamos cookies de análisis para entender cómo se usa el sitio y mejorarlo. Solo se activan si las aceptás.",
      accept: "Aceptar",
      reject: "Rechazar",
      manage: "Preferencias de cookies",
      privacyPolicy: "Política de privacidad",
    },
    legal: {
      updated: "Última actualización",
      navigation: "Información legal",
    },
  },

  navigation: [
    { label: "Sobre mí", href: "/#about" },
    { label: "Servicios", href: "/#services" },
    { label: "Trabajos", href: "/#gallery" },
    { label: "Contacto", href: "/#cta" },
  ],

  header: {
    variant: "standard",
  },

  footer: {
    location: "Rosario, Roldán y Baigorria",
    legal: [
      { label: "Política de privacidad", href: "/legal/privacy" },
      { label: "Términos y condiciones", href: "/legal/terms" },
    ],
  },

  social: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/saintaure.ros/?hl=es",
    },
  ],

  floatingWhatsApp: {
    message: "Hola, quiero consultar un turno.",
  },
};
