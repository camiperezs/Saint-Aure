export function trackScroll(root: HTMLElement, list: HTMLElement): void {
  const update = (): void => {
    const max = list.scrollWidth - list.clientWidth;
    const size = list.scrollWidth > 0 ? list.clientWidth / list.scrollWidth : 1;
    const position = max > 0 ? list.scrollLeft / max : 0;

    root.style.setProperty("--scroll-size", String(size));
    root.style.setProperty("--scroll-position", String(position));
    root.toggleAttribute("data-scrolled", list.scrollLeft > 4);
    root.toggleAttribute("data-at-end", list.scrollLeft >= max - 4);
  };

  list.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(list);
}
