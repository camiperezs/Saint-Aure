import { expect, test } from "./fixtures";

const photos = "[data-services-item]";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("muestra el primer servicio abierto al cargar", async ({ page }) => {
  await expect(page.locator(photos).first()).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(page.locator(`${photos}[aria-expanded=true]`)).toHaveCount(1);
});

test("el panel cerrado es inert", async ({ page }) => {
  const panels = page.locator(".services__panel");
  await expect(panels.first()).not.toHaveAttribute("inert", "");
  await expect(panels.nth(1)).toHaveAttribute("inert", "");
});

test("un clic abre otro servicio y cierra el anterior", async ({ page }) => {
  const items = page.locator(photos);

  await items.nth(1).click();

  await expect(items.nth(1)).toHaveAttribute("aria-expanded", "true");
  await expect(items.first()).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".services__panel").nth(1)).not.toHaveAttribute(
    "inert",
    "",
  );
});

test("las flechas recorren los servicios en ciclo", async ({ page }) => {
  const items = page.locator(photos);
  const last = (await items.count()) - 1;

  await page.locator("[data-services-next]").dispatchEvent("click");
  await expect(items.nth(1)).toHaveAttribute("aria-expanded", "true");

  await page.locator("[data-services-prev]").dispatchEvent("click");
  await expect(items.first()).toHaveAttribute("aria-expanded", "true");
  await page.locator("[data-services-prev]").dispatchEvent("click");
  await expect(items.nth(last)).toHaveAttribute("aria-expanded", "true");

  await page.locator("[data-services-next]").dispatchEvent("click");
  await expect(items.first()).toHaveAttribute("aria-expanded", "true");
});

test("los segmentos abren su servicio", async ({ page, isMobile }) => {
  test.skip(isMobile, "La navegación de segmentos es de escritorio");
  const segments = page.locator("[data-services-segment]");

  await segments.nth(2).click();

  await expect(segments.nth(2)).toHaveAttribute("aria-pressed", "true");
  await expect(segments.first()).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(photos).nth(2)).toHaveAttribute(
    "aria-expanded",
    "true",
  );
});

test("el teclado mueve entre servicios desde los segmentos", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "El teclado se prueba en desktop");
  const segments = page.locator("[data-services-segment]");
  const last = (await segments.count()) - 1;

  await segments.first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(segments.nth(1)).toBeFocused();
  await expect(segments.nth(1)).toHaveAttribute("aria-pressed", "true");

  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expect(segments.nth(last)).toBeFocused();
});

test("Enter sobre una foto abre el servicio", async ({ page, isMobile }) => {
  test.skip(isMobile, "El teclado se prueba en desktop");
  const second = page.locator(photos).nth(1);

  await second.focus();
  await page.keyboard.press("Enter");

  await expect(second).toHaveAttribute("aria-expanded", "true");
});

test("el CTA lleva el mensaje del servicio abierto", async ({ page }) => {
  await page.locator(photos).nth(1).click();

  const title = await page
    .locator(".services__item[data-open] .services__name")
    .textContent();
  const href = await page
    .locator(".services__item[data-open] a")
    .last()
    .getAttribute("href");

  expect(decodeURIComponent((href ?? "").replaceAll("+", " "))).toContain(
    `Hola, quiero consultar por ${title}.`,
  );
});

for (const width of [320, 375, 768, 1024, 1440]) {
  test(`no desborda a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    const pageOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    const sectionOverflow = await page
      .locator("#services")
      .evaluate((section) => {
        const limit = section.getBoundingClientRect().right;
        return [...section.querySelectorAll("*")]
          .filter((el) => !el.closest("[inert], .services__photo"))
          .filter((el) => el.getBoundingClientRect().right > limit + 1)
          .map((el) => el.className || el.tagName);
      });

    expect(pageOverflow).toBe(0);
    expect(sectionOverflow).toEqual([]);
  });
}

for (const [width, height] of [
  [320, 640],
  [360, 640],
  [390, 844],
  [600, 800],
  [820, 1180],
  [1024, 600],
  [1280, 593],
]) {
  test(`cada servicio muestra su contenido completo a ${width}x${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const items = page.locator(photos);
    const count = await items.count();

    for (let index = 0; index < count; index++) {
      await items
        .nth(index)
        .evaluate((element: HTMLElement) => element.click());
      const detail = page
        .locator(".services__item[data-open] .services__detail")
        .first();
      await expect(detail).toHaveCSS("opacity", "1");
      const clipped = await page
        .locator(".services__item[data-open]")
        .evaluate((item) => {
          const panel = item
            .querySelector(".services__panel")
            ?.getBoundingClientRect();
          const bottom = Math.max(
            ...[
              ...(item.querySelector(".services__detail")?.children ?? []),
            ].map((child) => child.getBoundingClientRect().bottom),
          );
          return panel ? bottom > panel.bottom : true;
        });
      expect(clipped).toBe(false);
    }
  });
}

test("abrir /#services-color-glow deja ese servicio abierto", async ({
  page,
}) => {
  await page.goto("/#services-color-glow");

  await expect(
    page.locator("#services-color-glow [data-services-item]"),
  ).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator(`${photos}[aria-expanded=true]`)).toHaveCount(1);
});

test("el hashtag de About abre su servicio", async ({ page }) => {
  await page
    .locator('.about__specialties a[href="#services-sleek-hair"]')
    .click();

  await expect(
    page.locator("#services-sleek-hair [data-services-item]"),
  ).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator(`${photos}[aria-expanded=true]`)).toHaveCount(1);
});
