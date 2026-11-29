const HOVER_MIN_WIDTH = 1120;

function intentDelay(): number {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue("--duration-intent")
    .trim();
  const ms = parseFloat(value);
  return Number.isFinite(ms) ? ms : 220;
}

export function initServices(root: HTMLElement): void {
  const items = Array.from(
    root.querySelectorAll<HTMLElement>(".services__item"),
  );
  const photos = Array.from(
    root.querySelectorAll<HTMLButtonElement>("[data-services-item]"),
  );
  const segments = Array.from(
    root.querySelectorAll<HTMLButtonElement>("[data-services-segment]"),
  );
  const previous = root.querySelector<HTMLButtonElement>(
    "[data-services-prev]",
  );
  const next = root.querySelector<HTMLButtonElement>("[data-services-next]");

  if (items.length === 0 || items.length !== photos.length) {
    return;
  }

  let current = Math.max(
    0,
    items.findIndex((item) => item.hasAttribute("data-open")),
  );
  let timer: number | undefined;

  function open(index: number): void {
    root.dataset.direction = index < current ? "prev" : "next";
    current = index;
    items.forEach((item, i) => {
      const isOpen = i === index;
      item.toggleAttribute("data-open", isOpen);
      photos[i].setAttribute("aria-expanded", String(isOpen));
      const panel = item.querySelector<HTMLElement>(".services__panel");
      if (panel) {
        panel.inert = !isOpen;
      }
      segments[i]?.setAttribute("aria-pressed", String(isOpen));
    });
  }

  function step(delta: number): void {
    open((current + delta + items.length) % items.length);
  }

  photos.forEach((photo, index) => {
    photo.addEventListener("click", () => open(index));
  });

  let pending = -1;

  items.forEach((item, index) => {
    item.addEventListener("mousemove", (event) => {
      if (window.innerWidth <= HOVER_MIN_WIDTH || pending === index) {
        return;
      }
      if (event.movementX === 0 && event.movementY === 0) {
        return;
      }
      window.clearTimeout(timer);
      pending = index;
      timer = window.setTimeout(() => {
        pending = -1;
        open(index);
      }, intentDelay());
    });
    item.addEventListener("mouseleave", () => {
      window.clearTimeout(timer);
      pending = -1;
    });
  });

  segments.forEach((segment, index) => {
    segment.addEventListener("click", () => open(index));
    segment.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
        return;
      }
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
      segments[current].focus();
    });
  });

  const section = root.closest("section");

  function openFromHash(hash: string): boolean {
    const index = items.findIndex((item) => `#${item.id}` === hash);
    if (index < 0) {
      return false;
    }
    open(index);
    return true;
  }

  function scrollToSection(): void {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    section?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }

  document
    .querySelectorAll<HTMLAnchorElement>("a[data-services-link]")
    .forEach((link) => {
      link.addEventListener("click", (event) => {
        const hash = new URL(link.href).hash;
        if (!openFromHash(hash)) {
          return;
        }
        event.preventDefault();
        history.pushState(null, "", hash);
        scrollToSection();
      });
    });

  window.addEventListener("hashchange", () => {
    if (openFromHash(location.hash)) {
      scrollToSection();
    }
  });

  openFromHash(location.hash);

  previous?.addEventListener("click", () => step(-1));
  next?.addEventListener("click", () => step(1));
}
