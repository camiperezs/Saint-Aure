import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { MOTION_OK } from "./config";
import { initAbout } from "./about";
import { initHeader } from "./header";
import { initStats } from "./stats";
import {
  countNumbers,
  drawRules,
  revealImages,
  revealLines,
  whenFontsReady,
} from "./helpers";

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;

root.dataset.motionReady = "";

const mm = gsap.matchMedia();

mm.add(MOTION_OK, () => {
  root.classList.add("has-motion");
  let cancelled = false;
  const fontsReady = whenFontsReady();

  const cleanupHeader = initHeader();

  void fontsReady.then(() => {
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
    cleanupHeader?.();
    root.classList.remove("has-motion");
  };
});
