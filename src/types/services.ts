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
  id: string;
  title: string;
  description: string;
  image: Image;
  category: string;
  duration?: string;
  modality: string;
  includes: string;
  actionLabel: string;
}

export interface ServiceLabels {
  featured: string;
  priceFrom: string;
  priceOnRequest: string;
  previous: string;
  next: string;
  toConfirm: string;
  view: string;
  consult: string;
  duration: string;
  modality: string;
  includes: string;
}

export interface Services {
  type: "services";
  title: string;
  titleAccent?: string;
  eyebrow?: string;
  note?: string;
  services: Service[];
}
