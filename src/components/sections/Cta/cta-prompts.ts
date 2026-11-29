const FADE_MS = 180;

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

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let timer: number | undefined;

  const show = (message: string) => {
    bubble.textContent = message;
    bubble.classList.remove("is-fading");
  };

  for (const item of items) {
    item.addEventListener("click", () => {
      const { message = "", href = "" } = item.dataset;

      for (const other of items) {
        other.setAttribute("aria-pressed", String(other === item));
      }

      send.href = href;
      window.clearTimeout(timer);

      if (reduceMotion.matches) {
        show(message);
        return;
      }

      bubble.classList.add("is-fading");
      timer = window.setTimeout(() => show(message), FADE_MS);
    });
  }
}

for (const group of document.querySelectorAll<HTMLElement>(
  "[data-cta-prompts]",
)) {
  initPrompts(group);
}
