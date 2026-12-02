export function initCarousel(root: HTMLElement): void {
  const track = root.querySelector<HTMLElement>("[data-carousel-track]");
  const controls = root.querySelector<HTMLElement>("[data-carousel-controls]");
  const previous = root.querySelector<HTMLButtonElement>(
    "[data-carousel-prev]",
  );
  const next = root.querySelector<HTMLButtonElement>("[data-carousel-next]");

  if (!track || !controls || !previous || !next) {
    return;
  }

  const stepSize = () => {
    const item = track.firstElementChild;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;

    return item ? item.getBoundingClientRect().width + gap : track.clientWidth;
  };

  const maxScroll = () => track.scrollWidth - track.clientWidth;

  const update = () => {
    controls.hidden = maxScroll() <= 1;
  };

  const scroll = (direction: 1 | -1) => {
    const atStart = track.scrollLeft <= 1;
    const atEnd = track.scrollLeft >= maxScroll() - 1;

    if (direction === -1 && atStart) {
      track.scrollTo({ left: maxScroll() });
      return;
    }

    if (direction === 1 && atEnd) {
      track.scrollTo({ left: 0 });
      return;
    }

    track.scrollBy({ left: direction * stepSize() });
  };

  previous.addEventListener("click", () => scroll(-1));
  next.addEventListener("click", () => scroll(1));
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);

  requestAnimationFrame(update);
}
