import type { TitleSegment } from "./hero";

export interface CtaPrompt {
  label: string;
  message: string;
}

export interface CTA {
  type: "cta";
  eyebrow: string;
  title: TitleSegment[];
  description: string;
  prompts: CtaPrompt[];
  promptsLabel: string;
  chat: {
    name: string;
    caption: string;
    greeting: string;
    sendLabel: string;
  };
}
