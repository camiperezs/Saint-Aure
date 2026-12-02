const IDLE_TIMEOUT_MS = 1200;

const root = document.documentElement;

const load = () => {
  if (root.classList.contains("has-motion")) {
    void import("./index");
  }
};

if ("requestIdleCallback" in window) {
  requestIdleCallback(load, { timeout: IDLE_TIMEOUT_MS });
} else {
  setTimeout(load, 1);
}
