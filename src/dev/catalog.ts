import type { Section } from "@/types/section";
import { page } from "@/content/page";
import { testimonialsSample } from "./testimonials-sample";

export interface CatalogEntry {
  label: string;
  section?: Section;
}

function sectionsOf(type: Section["type"]): Section[] {
  return page.sections.filter((section) => section.type === type);
}

function variants(
  type: Section["type"],
  names: string[],
  fallback?: Section,
): CatalogEntry[] {
  const [base = fallback] = sectionsOf(type);

  if (!base) {
    return [];
  }

  return names.map((variant) => ({
    label: `${type} · ${variant}`,
    section: { ...base, variant } as Section,
  }));
}

export const catalog: CatalogEntry[] = [
  ...sectionsOf("about").map((section) => ({ label: "about", section })),
  ...variants("logos", ["row", "grid"]),
  ...sectionsOf("services").map((section) => ({ label: "services", section })),
  ...sectionsOf("stats").map((section) => ({ label: "stats", section })),
  ...sectionsOf("pricing").map((section) => ({ label: "pricing", section })),
  ...variants("benefits", ["grid", "horizontal"]),
  ...variants("process", ["steps", "timeline"]),
  ...sectionsOf("video").map((section) => ({ label: "video", section })),
  ...variants(
    "testimonials",
    ["cards", "carousel", "bento"],
    testimonialsSample,
  ),
  ...variants("gallery", ["grid", "masonry", "mosaic"]),
  ...variants("faq", ["accordion", "grid"]),
  ...variants("location", ["map", "information"]),
  ...variants("contact", ["split", "centered", "form"]),
  ...sectionsOf("cta").map((section) => ({ label: "cta", section })),
];
