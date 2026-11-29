import type { Action } from "./action";
import type { Image } from "./image";

export interface GalleryItem {
  image: Image;
  category?: string;
  title?: string;
  description?: string;
  aspectRatio?: "1/1" | "4/5" | "4/3" | "3/4" | "16/9";
}

export interface GalleryLabels {
  open: string;
  view: string;
  close: string;
  previous: string;
  next: string;
}

export interface Gallery {
  type: "gallery";
  variant: "grid" | "masonry" | "portfolio" | "mosaic";
  eyebrow?: string;
  title: string;
  description?: string;
  images: GalleryItem[];
  lightbox?: boolean;
  action?: Action;
  handle?: string;
}
