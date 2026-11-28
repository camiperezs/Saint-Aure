import { expect, test } from "./fixtures";

const SCREENS = [
  { width: 1366, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

// El hero va debajo del header (overlay): ocupa toda la pantalla.
// Secciones corregidas: cada una entra en `100svh` menos el alto del header.
// Se suma una por una cuando se trabaja (docs/plans/componentes-unicos.md D10).
const SECTIONS = [
  { name: "hero", selector: ".hero-stage", underHeader: true },
  { name: "About", selector: "#about", pending: true },
];

for (const screen of SCREENS) {
  for (const section of SECTIONS) {
    test(`${section.name} entra en una pantalla a ${screen.width}×${screen.height}`, async ({
      page,
      isMobile,
    }) => {
      test.skip(isMobile, "El contrato de pantalla es de escritorio");
      test.fixme(
        section.pending === true,
        "About se rehace en la etapa 2 del plan",
      );
      await page.setViewportSize(screen);
      await page.goto("/");

      const { height, available } = await page.evaluate(
        ({ selector, underHeader }) => {
          const element = document.querySelector(selector);
          const header = document.querySelector("header");
          return {
            height: element?.getBoundingClientRect().height ?? Infinity,
            available:
              window.innerHeight -
              (underHeader ? 0 : (header?.offsetHeight ?? 0)),
          };
        },
        {
          selector: section.selector,
          underHeader: section.underHeader === true,
        },
      );

      expect(height).toBeLessThanOrEqual(available + 1);
    });
  }
}
