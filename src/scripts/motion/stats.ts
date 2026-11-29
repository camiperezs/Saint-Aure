import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { duration, ease, stagger } from "./config";

const SHEEN = "stats__item--sheen";
const HOVER = "(hover: hover) and (pointer: fine)";

/** Hace recorrer el destello una vez; si ya está corriendo, no lo reinicia. */
function sheen(item: HTMLElement): void {
  if (!item.classList.contains(SHEEN)) {
    item.classList.add(SHEEN);
  }
}

/**
 * Stats: las cifras cuentan (`countNumbers`) y el texto de cada placa sube
 * escalonado. El CSS deja ocultos los textos bajo `has-motion`; el failsafe de
 * motion-init.js los muestra. Al entrar, un destello recorre el marco interior
 * de cada placa (Stats.css, `stats__item--sheen`), y se repite en hover.
 */
export function initStats(): void {
  const items = gsap.utils.toArray<HTMLElement>(".stats__item");

  items.forEach((item) => {
    const parts = item.querySelectorAll<HTMLElement>(
      ".stats__value, .stats__label, .stats__description",
    );

    gsap.fromTo(
      parts,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: duration.reveal,
        ease: ease.enter,
        stagger: stagger.items,
        scrollTrigger: { trigger: item, start: "top 88%", once: true },
      },
    );

    item.addEventListener("animationend", (event) => {
      if (event.animationName === "stats-sheen") {
        item.classList.remove(SHEEN);
      }
    });

    item.addEventListener("pointerenter", () => {
      if (window.matchMedia(HOVER).matches) {
        sheen(item);
      }
    });
  });

  if (items.length === 0) {
    return;
  }

  ScrollTrigger.create({
    trigger: items[0].parentElement,
    start: "top 80%",
    once: true,
    onEnter: () => {
      items.forEach((item, index) => {
        gsap.delayedCall(duration.slow + index * stagger.plates, () =>
          sheen(item),
        );
      });
    },
  });
}
