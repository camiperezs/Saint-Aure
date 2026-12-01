const MOBILE = "(max-width: 39.9375rem)";

export function initAboutSteps(root: HTMLElement): void {
  const toggles = Array.from(
    root.querySelectorAll<HTMLButtonElement>(".about__step-toggle"),
  );
  const panels = toggles.map((toggle) =>
    document.getElementById(toggle.getAttribute("aria-controls") ?? ""),
  );
  const open = toggles.map((_, index) => index === 0);
  const media = window.matchMedia(MOBILE);

  function render(): void {
    toggles.forEach((toggle, index) => {
      const panel = panels[index];
      if (media.matches) {
        toggle.disabled = false;
        toggle.removeAttribute("role");
        toggle.setAttribute("aria-controls", panel?.id ?? "");
        toggle.setAttribute("aria-expanded", String(open[index]));
        panel?.toggleAttribute("hidden", !open[index]);
      } else {
        toggle.disabled = true;
        toggle.setAttribute("role", "none");
        toggle.removeAttribute("aria-expanded");
        toggle.removeAttribute("aria-controls");
        panel?.removeAttribute("hidden");
      }
    });
  }

  toggles.forEach((toggle, index) => {
    toggle.addEventListener("click", () => {
      open[index] = !open[index];
      render();
    });
  });

  media.addEventListener("change", render);
  render();
}
