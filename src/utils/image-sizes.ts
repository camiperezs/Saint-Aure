export interface ImageSlot {
  sizes: string;
  maxWidth: number;
}

export const imageSlots = {
  full: { sizes: "100vw", maxWidth: 2000 },
  half: { sizes: "(min-width: 64rem) 50vw, 100vw", maxWidth: 1600 },
  content: { sizes: "(min-width: 70rem) 70rem, 100vw", maxWidth: 2000 },
  column: {
    sizes: "(min-width: 64rem) 33vw, (min-width: 48rem) 50vw, 100vw",
    maxWidth: 1024,
  },
  mosaic: { sizes: "(min-width: 64rem) 33vw, 85vw", maxWidth: 640 },
  avatar: { sizes: "3rem", maxWidth: 160 },
  logo: { sizes: "10rem", maxWidth: 320 },
  hero: { sizes: "(min-width: 64rem) 48vw, 62vw", maxWidth: 1280 },
  about: {
    sizes: "(min-width: 64rem) 22vw, (min-width: 40rem) 36vw, 100vw",
    maxWidth: 800,
  },
  services: {
    sizes: "(min-width: 70.0625rem) 45vw, 85vw",
    maxWidth: 1280,
  },
} as const satisfies Record<string, ImageSlot>;

export const imageWidths = [320, 480, 640, 800, 1024, 1280, 1600, 2000];

export const imageQuality = 72;

export const fullImageWidth = 1600;

export const fullImageQuality = 80;

export const slotWidths = (slot: ImageSlot, original: number) => {
  const top = Math.min(slot.maxWidth, original);
  return [...imageWidths.filter((width) => width < top), top];
};
