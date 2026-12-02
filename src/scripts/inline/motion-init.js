(() => {
  const root = document.documentElement;

  if (!matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    return;
  }

  root.classList.add("has-motion");

  setTimeout(() => {
    if (!("motionReady" in root.dataset)) {
      root.dataset.motionLate = "";
      root.classList.remove("has-motion");
    }
  }, 3000);
})();
