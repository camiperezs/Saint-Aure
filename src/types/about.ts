import type { Action } from "./action";
import type { Image } from "./image";

export interface AboutStep {
  title: string;
  description: string;
}

/**
 * Sobre el profesional en tres zonas (texto, retrato alto, pasos) con una
 * cita ancha y su firma debajo.
 */
export interface About {
  type: "about";
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  specialties?: string[];
  image: Image;
  steps: AboutStep[];
  quote: string;
  quoteAccent?: string;
  quoteAuthor: string;
  quoteRole?: string;
  action?: Action;
}
