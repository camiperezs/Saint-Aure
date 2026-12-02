import { expect, test } from "./fixtures";

const SCREENS = [
  { width: 1366, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

const SECTIONS = [
  { name: "hero", selector: ".hero", underHeader: true },
  { name: "About", selector: "#about", fill: true },
  { name: "Services", selector: "#services", fill: true },
  { name: "Gallery", selector: "#gallery", fill: true },
  { name: "Stats", selector: "#stats", maxViewport: 0.6 },
  { name: "Testimonials", selector: "#testimonials" },
  { name: "Cta", selector: "#cta" },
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

test("Cta ocupa la pantalla en mobile a 390×844", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const { height, available, scrollWidth } = await page.evaluate(() => {
    const section = document.querySelector("#cta");
    const header = document.querySelector("header");
    return {
      height: section?.getBoundingClientRect().height ?? Infinity,
      available: window.innerHeight - (header?.offsetHeight ?? 0),
      scrollWidth: document.documentElement.scrollWidth,
    };
  });

  expect(height).toBeLessThanOrEqual(available + 1);
  expect(height).toBeGreaterThanOrEqual(available - 1);
  expect(scrollWidth).toBeLessThanOrEqual(390);
});
