import type { TitleSegment } from "./hero";

export interface CtaPrompt {
  label: string;
  message: string;
}

export interface CTA {
  type: "cta";
  eyebrow: string;
  /** El segmento con `accent` va en itálica dorada. */
  title: TitleSegment[];
  description: string;
  /** El primero es el mensaje por defecto (sin JS, el botón lo usa). */
  prompts: CtaPrompt[];
  /** `aria-label` del grupo de atajos. */
  promptsLabel: string;
  chat: {
    name: string;
    caption: string;
    greeting: string;
    sendLabel: string;
  };
}
