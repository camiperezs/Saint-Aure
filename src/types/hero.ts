import type { ImageMetadata } from "astro";
import type { Action } from "./action";

export interface TitleSegment {
  text: string;
  accent?: boolean;
}

export type TitleLine = TitleSegment[];

export interface Hero {
  eyebrow: string;
  titleLines: TitleLine[];
  paragraphs: string[];
  image: { src: ImageMetadata; alt: string };
  primaryAction: Action;
  secondaryAction: Action;
}
