import { gsap } from "gsap";
import { duration, ease } from "./config";

/**
 * Efecto magnético en el botón de enviar del CTA. Solo con puntero
 * fino (se registra dentro de `matchMedia`). El botón se acerca un poco al
 * cursor cuando está cerca, vía `--mx` / `--my` (el CSS aplica `translate`),
 * así no pisa el `scale` de `:active`. Devuelve la limpieza.
 */
export function initMagnetic(): () => void {
  const reach = 56;
  const pull = 0.3;
  const max = 10;

  const items = Array.from(
    document.querySelectorAll<HTMLElement>(".cta-chat__send"),
  ).map((element) => {
    element.dataset.magnetic = "";
    return {
      element,
      x: gsap.quickTo(element, "--mx", {
        duration: duration.reveal,
        ease: ease.out,
      }),
      y: gsap.quickTo(element, "--my", {
        duration: duration.reveal,
        ease: ease.out,
      }),
      offsetX: 0,
      offsetY: 0,
    };
  });

  const clamp = (value: number) => Math.max(-max, Math.min(max, value));

  const onMove = (event: PointerEvent) => {
    for (const item of items) {
      const rect = item.element.getBoundingClientRect();
      // El rect incluye el desplazamiento actual: se resta para medir contra
      // el centro de reposo y evitar el temblor.
      const cx = rect.left + rect.width / 2 - item.offsetX;
      const cy = rect.top + rect.height / 2 - item.offsetY;
      const dx = event.clientX - cx;
      const dy = event.clientY - cy;
      const near =
        Math.abs(dx) < rect.width / 2 + reach &&
        Math.abs(dy) < rect.height / 2 + reach;

      item.offsetX = near ? clamp(dx * pull) : 0;
      item.offsetY = near ? clamp(dy * pull) : 0;
      item.x(item.offsetX);
      item.y(item.offsetY);
    }
  };

  const onLeave = () => {
    for (const item of items) {
      item.offsetX = 0;
      item.offsetY = 0;
      item.x(0);
      item.y(0);
    }
  };

  document.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);

  return () => {
    document.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    for (const item of items) {
      delete item.element.dataset.magnetic;
      gsap.set(item.element, { clearProps: "--mx,--my" });
    }
  };
}
