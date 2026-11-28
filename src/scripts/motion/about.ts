import { gsap } from "gsap";
import { ease } from "./config";

/**
 * About: la foto se revela con `clip-path` (helper `revealImages`, marcado en
 * el marco) y además tiene parallax interno con scrub. El texto del título lo
 * cubre `revealLines`. Solo `transform` y `opacity`.
 */
export function initAbout(): void {
  document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((frame) => {
    const image = frame.querySelector<HTMLElement>("img");

    if (!image) {
      return;
    }

    gsap.fromTo(
      image,
      { yPercent: -4 },
      {
        yPercent: 4,
        ease: ease.scrub,
        scrollTrigger: {
          trigger: frame,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });
}
