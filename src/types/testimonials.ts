import type { Action } from "./action";
import type { Image } from "./image";

export type TestimonialIdentity =
  | {
      type: "photo";
      image: Image;
    }
  | {
      type: "initials";
      value: string;
    }
  | {
      type: "none";
    };

export interface Testimonial {
  name: string;
  quote: string;
  role?: string;
  identity?: TestimonialIdentity;
  rating?: number;
  service?: string;
  date?: string;
  tags?: string[];
  featured?: boolean;
  source?: {
    label: string;
    href?: string;
  };
}

export interface TestimonialSummary {
  rating: number;
  count: string;
  label: string;
  action: Action;
}

export interface TestimonialLabels {
  previous: string;
  next: string;
  rating: string;
}

export interface Testimonials {
  type: "testimonials";
  variant: "cards" | "carousel" | "bento";
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  description?: string;
  summary?: TestimonialSummary;
  items: Testimonial[];
}
