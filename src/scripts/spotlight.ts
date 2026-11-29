const query = window.matchMedia(
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
);
const root = document.documentElement;
let frame = 0;
let x = 0;
let y = 0;

function paint(): void {
  frame = 0;
  root.style.setProperty("--spot-x", `${x}px`);
  root.style.setProperty("--spot-y", `${y}px`);
}

function move(event: PointerEvent): void {
  if (event.pointerType !== "mouse") {
    return;
  }

  x = event.clientX;
  y = event.clientY;
  root.toggleAttribute("data-spotlight", true);
  frame ||= requestAnimationFrame(paint);
}

function leave(): void {
  root.toggleAttribute("data-spotlight", false);
}

function sync(): void {
  if (query.matches) {
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return;
  }

  window.removeEventListener("pointermove", move);
  document.documentElement.removeEventListener("pointerleave", leave);
  leave();
}

query.addEventListener("change", sync);
sync();
