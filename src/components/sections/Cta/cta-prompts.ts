import { trackScroll } from "@/scripts/scroll-progress";

function initPrompts(group: HTMLElement): void {
  const scope = group.closest<HTMLElement>(".cta");
  const bubble = scope?.querySelector<HTMLElement>(".cta-bubble--out");
  const send = scope?.querySelector<HTMLAnchorElement>(".cta-chat__send");
  const items = [
    ...group.querySelectorAll<HTMLButtonElement>("[data-message]"),
  ];

  if (!bubble || !send) {
    return;
  }

  const list = group.querySelector<HTMLElement>(".cta-prompts__list");

  if (list) {
    trackScroll(group, list);
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  for (const item of items) {
    item.addEventListener("click", () => {
      const { message = "", href = "" } = item.dataset;

      for (const other of items) {
        other.setAttribute("aria-pressed", String(other === item));
      }

      send.href = href;
      bubble.textContent = message;

      if (!reduceMotion.matches) {
        bubble.getAnimations().forEach((animation) => animation.cancel());
        bubble.animate(
          [
            { opacity: 0, transform: "translateY(0.75rem) scale(0.9)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 320, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
        );
      }
    });
  }
}

for (const group of document.querySelectorAll<HTMLElement>(
  "[data-cta-prompts]",
)) {
  initPrompts(group);
}
