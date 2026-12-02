import type { TrackEvent } from "@/scripts/conversions";
import { sectionName } from "@/scripts/section-name";

const VISIBLE_RATIO = 0.4;

export function initSectionViews(track: TrackEvent): void {
  const sections = document.querySelectorAll<HTMLElement>("main > section");

  if (sections.length === 0 || !("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          track("section_view", { section: sectionName(entry.target) });
        }
      }
    },
    { threshold: VISIBLE_RATIO },
  );

  sections.forEach((section) => observer.observe(section));
}
