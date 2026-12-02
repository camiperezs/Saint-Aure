import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { MOTION_OK } from "./config";
import { initAbout } from "./about";
import { initStats } from "./stats";
import {
  countNumbers,
  drawRules,
  revealImages,
  revealLines,
  whenFontsReady,
} from "./helpers";

const root = document.documentElement;

function startMotion(): void {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  root.dataset.motionReady = "";

  gsap.matchMedia().add(MOTION_OK, () => {
    root.classList.add("has-motion");
    let cancelled = false;

    void whenFontsReady().then(() => {
      if (cancelled) {
        return;
      }

      revealLines();
      drawRules();
      revealImages();
      countNumbers();
      initAbout();
      initStats();
      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      root.classList.remove("has-motion");
    };
  });
}

if (!("motionLate" in root.dataset)) {
  startMotion();
}
