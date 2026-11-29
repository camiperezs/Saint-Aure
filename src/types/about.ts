import type { Action } from "./action";
import type { Image } from "./image";

export interface AboutStep {
  title: string;
  description: string;
}

export interface AboutSpecialty {
  label: string;
  href: string;
}

export interface About {
  type: "about";
  eyebrow?: string;
  title: string;
  paragraphs: string[];
  specialties?: AboutSpecialty[];
  image: Image;
  steps: AboutStep[];
  quote: string;
  quoteAccent?: string;
  quoteAuthor: string;
  quoteRole?: string;
  action?: Action;
}
