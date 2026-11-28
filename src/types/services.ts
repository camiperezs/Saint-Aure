import type { Image } from "./image";

export type Price =
  | {
      type: "fixed";
      amount: number;
      currency: string;
    }
  | {
      type: "starting-at";
      amount: number;
      currency: string;
    }
  | {
      type: "range";
      min: number;
      max: number;
      currency: string;
    }
  | {
      type: "quote";
      label?: string;
    }
  | {
      type: "custom";
      label: string;
    };

export interface Service {
  title: string;
  description: string;
  image: Extract<Image, { width: number }>;
  category: string;
  duration?: string;
  modality: string;
  includes: string;
  price: Price;
}

export interface ServiceLabels {
  featured: string;
  priceFrom: string;
  priceOnRequest: string;
  previous: string;
  next: string;
  toConfirm: string;
  view: string;
  duration: string;
  modality: string;
  includes: string;
}

export interface Services {
  type: "services";
  title: string;
  eyebrow?: string;
  description?: string;
  services: Service[];
}
