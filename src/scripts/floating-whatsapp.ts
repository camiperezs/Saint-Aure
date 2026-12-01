const HIDE_OVER = ".hero, .cta";

export function initFloatingWhatsApp(button: HTMLElement): void {
  const targets = [...document.querySelectorAll<HTMLElement>(HIDE_OVER)];
  const showing = new Set<Element>();

  const update = () => {
    button.toggleAttribute("data-floating-visible", showing.size === 0);
  };

  if (targets.length === 0 || !("IntersectionObserver" in window)) {
    update();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          showing.add(entry.target);
        } else {
          showing.delete(entry.target);
        }
      }
      update();
    },
    { rootMargin: "-75% 0px 0px 0px" },
  );

  targets.forEach((target) => observer.observe(target));
}
