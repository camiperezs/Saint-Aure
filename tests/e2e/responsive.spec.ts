import { expect, test } from "./fixtures";

const SCREENS = [
  { width: 320, height: 568 },
  { width: 360, height: 640 },
  { width: 390, height: 844 },
  { width: 600, height: 900 },
  { width: 820, height: 1180 },
  { width: 1024, height: 600 },
  { width: 1280, height: 593 },
  { width: 1366, height: 768 },
  { width: 1920, height: 1080 },
];

const SECTIONS = ["#about", "#services", "#stats", "#gallery", "#cta"];

for (const screen of SCREENS) {
  test.describe(`${screen.width}×${screen.height}`, () => {
    test.use({ viewport: screen });
    test.skip(({ isMobile }) => isMobile, "Las resoluciones se fijan aquí");

    test("no tiene scroll horizontal", async ({ page }) => {
      await page.goto("/");
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test("ninguna sección corta su contenido", async ({ page }) => {
      await page.goto("/");
      const clipped = await page.evaluate((selectors) => {
        const found: string[] = [];
        const roots = ["header", ".hero", "footer", ...selectors];
        const hasOwnText = (node: Element) =>
          [...node.childNodes].some(
            (child) =>
              child.nodeType === Node.TEXT_NODE && child.textContent?.trim(),
          );
        for (const selector of roots) {
          const root = document.querySelector(selector);
          if (!root) continue;
          const clippers = [root, ...root.querySelectorAll("*")].filter(
            (node): node is HTMLElement => {
              if (!(node instanceof HTMLElement)) return false;
              const style = getComputedStyle(node);
              return (
                style.overflowX === "hidden" || style.overflowY === "hidden"
              );
            },
          );
          for (const clipper of clippers) {
            if (clipper.closest("[inert], [hidden]")) continue;
            if (clipper.matches(".hero-title__line, .services__item")) continue;
            const frame = clipper.getBoundingClientRect();
            const style = getComputedStyle(clipper);
            for (const node of clipper.querySelectorAll("*")) {
              const isControl = node.matches("a, button");
              if (!isControl && !hasOwnText(node)) continue;
              if (node.closest("[inert], [hidden], .visually-hidden")) continue;
              const box = node.getBoundingClientRect();
              if (box.width === 0 || box.height === 0) continue;
              const cutX =
                style.overflowX === "hidden" &&
                (box.left < frame.left - 1 || box.right > frame.right + 1);
              const cutY =
                style.overflowY === "hidden" &&
                (box.top < frame.top - 1 || box.bottom > frame.bottom + 1);
              if (cutX || cutY) {
                found.push(
                  `${selector} ${clipper.className} > ${node.tagName.toLowerCase()}.${node.className}`,
                );
              }
            }
          }
        }
        return found;
      }, SECTIONS);
      expect(clipped).toEqual([]);
    });

    test("las secciones no se salen del ancho de la pantalla", async ({
      page,
    }) => {
      await page.goto("/");
      const outside = await page.evaluate((selectors) => {
        const width = document.documentElement.clientWidth;
        return [".hero", ...selectors, "footer"].filter((selector) => {
          const box = document.querySelector(selector)?.getBoundingClientRect();
          return !box || box.left < -1 || box.right > width + 1;
        });
      }, SECTIONS);
      expect(outside).toEqual([]);
    });
  });
}
