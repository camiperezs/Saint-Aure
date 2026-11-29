import { expect, test } from "./fixtures";

const SCREENS = [
  { width: 1366, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

const SECTIONS = [
  { name: "hero", selector: ".hero", underHeader: true },
  { name: "About", selector: "#about" },
  { name: "Services", selector: "#services", underHeader: true, fill: true },
  { name: "Gallery", selector: "#gallery", underHeader: true, fill: true },
  { name: "Stats", selector: "#stats", maxViewport: 0.6 },
  { name: "Cta", selector: "#cta", underHeader: true, fill: true },
];

for (const screen of SCREENS) {
  for (const section of SECTIONS) {
    const contract = section.fill ? "ocupa" : "entra en";
    test(`${section.name} ${contract} una pantalla a ${screen.width}×${screen.height}`, async ({
      page,
      isMobile,
    }) => {
      test.skip(isMobile, "El contrato de pantalla es de escritorio");
      await page.setViewportSize(screen);
      await page.goto("/");

      const { height, available } = await page.evaluate(
        ({ selector, underHeader, maxViewport }) => {
          const element = document.querySelector(selector);
          const header = document.querySelector("header");
          return {
            height: element?.getBoundingClientRect().height ?? Infinity,
            available: maxViewport
              ? window.innerHeight * maxViewport
              : window.innerHeight -
                (underHeader ? 0 : (header?.offsetHeight ?? 0)),
          };
        },
        {
          selector: section.selector,
          underHeader: section.underHeader === true,
          maxViewport: section.maxViewport ?? 0,
        },
      );

      expect(height).toBeLessThanOrEqual(available + 1);
      if (section.fill) expect(height).toBeGreaterThanOrEqual(available - 1);
    });
  }
}
