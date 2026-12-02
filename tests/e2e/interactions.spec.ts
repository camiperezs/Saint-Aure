import { expect, setStorage, test } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await setStorage(page, "cookie-consent", "denied");
  await page.goto("/");
});

test("carousel controls wrap around at both ends", async ({ page }) => {
  const controls = page.locator("[data-carousel-controls]");
  test.skip((await controls.count()) === 0, "No carousel on this page");
  test.skip(await controls.isHidden(), "Carousel items fit without scrolling");

  const previous = page.locator("[data-carousel-prev]");
  const next = page.locator("[data-carousel-next]");

  const track = page.locator("[data-carousel-track]");
  const position = () => track.evaluate((element) => element.scrollLeft);
  const end = await track.evaluate(
    (element) => element.scrollWidth - element.clientWidth,
  );

  await previous.click();
  await expect.poll(position).toBeGreaterThan(end - 2);

  await next.click();
  await expect.poll(position).toBeLessThan(2);
  await expect(next).toBeFocused();
});

test("lightbox opens, navigates, closes and restores focus", async ({
  page,
}) => {
  const triggers = page.locator(".gallery__trigger");
  test.skip((await triggers.count()) < 2, "No gallery lightbox on this page");

  const altOf = (index: number) =>
    triggers.nth(index).locator("img").getAttribute("alt");
  const dialog = page.locator("[data-lightbox]");
  const image = page.locator("[data-lightbox-image].is-active");

  await triggers.first().click();
  await expect(dialog).toBeVisible();
  await expect(image).toHaveAttribute("alt", (await altOf(0)) ?? "");
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).overflow,
    ),
  ).toBe("hidden");

  await page.keyboard.press("ArrowRight");
  await expect(image).toHaveAttribute("alt", (await altOf(1)) ?? "");

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(triggers.first()).toBeFocused();
});

test("mosaic gallery has five photos and a safe Instagram link", async ({
  page,
}) => {
  const gallery = page.locator(".gallery--mosaic");
  test.skip((await gallery.count()) === 0, "No mosaic gallery on this page");

  await expect(gallery.locator(".gallery__trigger")).toHaveCount(5);

  const more = gallery.locator("a.gallery__more");
  await expect(more).toHaveCount(1);
  await expect(more).toHaveAttribute("href", /instagram\.com\/saintaure\.ros/);
  await expect(more).toHaveAttribute("target", "_blank");
  await expect(more).toHaveAttribute("rel", /noopener/);
  await expect(more).toHaveAttribute("rel", /noreferrer/);
});

test("FAQ allows several answers open at once", async ({ page }) => {
  const questions = page.locator(".faq__item summary");
  test.skip((await questions.count()) < 2, "No FAQ accordion on this page");

  await questions.nth(0).click();
  await questions.nth(1).click();

  await expect(page.locator(".faq__item[open]")).toHaveCount(2);
});

test("embeds load only after an explicit request", async ({ page }) => {
  const embeds = page.locator("[data-embed]");
  const count = await embeds.count();
  test.skip(count === 0, "No embeds on this page");

  await expect(page.locator("main iframe")).toHaveCount(0);

  for (let index = 0; index < count; index++) {
    const embed = embeds.nth(index);
    await embed.locator("[data-embed-load]").click();
    await expect(embed.locator("iframe")).toHaveAttribute("title", /.+/);
  }
});

test("external WhatsApp links open safely in a new tab", async ({ page }) => {
  const links = page.locator('main a[href^="https://wa.me/"]');
  const count = await links.count();
  test.skip(count === 0, "No WhatsApp links on this page");

  for (let index = 0; index < count; index++) {
    const link = links.nth(index);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
  }
});

test("cta shortcuts change the chat message and the WhatsApp link", async ({
  page,
}) => {
  const prompts = page.locator(".cta-prompts__item");
  test.skip((await prompts.count()) < 3, "No CTA shortcuts on this page");

  const bubble = page.locator(".cta-bubble--out");
  const send = page.locator(".cta-chat__send");
  const firstMessage =
    (await prompts.first().getAttribute("data-message")) ?? "";

  const sentText = async () =>
    new URL((await send.getAttribute("href")) ?? "").searchParams.get("text");

  await expect(bubble).toHaveText(firstMessage);
  expect(await sentText()).toBe(firstMessage);

  const third = prompts.nth(2);
  const message = (await third.getAttribute("data-message")) ?? "";
  await third.focus();
  await page.keyboard.press("Enter");

  await expect(third).toHaveAttribute("aria-pressed", "true");
  await expect(prompts.first()).toHaveAttribute("aria-pressed", "false");
  await expect(bubble).toHaveText(message);
  expect(await sentText()).toBe(message);
});

test("a 390 px el botón flotante se oculta en el hero y en el contacto", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const floating = page.locator(".whatsapp-floating");
  test.skip((await floating.count()) === 0, "No floating WhatsApp button");

  await expect(floating).toBeHidden();

  await page
    .locator(".about")
    .evaluate((section) => section.scrollIntoView({ block: "start" }));
  await expect(floating).toBeVisible();

  await page
    .locator(".cta")
    .evaluate((section) => section.scrollIntoView({ block: "start" }));
  await expect(floating).toBeHidden();
});

test("a 1280 px el botón flotante se ve siempre", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");

  const floating = page.locator(".whatsapp-floating");
  test.skip((await floating.count()) === 0, "No floating WhatsApp button");

  await expect(floating).toBeVisible();

  await page
    .locator(".cta")
    .evaluate((section) => section.scrollIntoView({ block: "start" }));
  await expect(floating).toBeVisible();
});

test("a 390 px los pasos de About se abren y se cierran", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const toggles = page.locator("#about .about__step-toggle");
  const first = toggles.nth(0);
  const second = toggles.nth(1);
  const secondPanel = page.locator("#about-step-2");

  await expect(first).toHaveAttribute("aria-expanded", "true");
  await expect(second).toHaveAttribute("aria-expanded", "false");
  await expect(secondPanel).toBeHidden();

  await second.click();
  await expect(second).toHaveAttribute("aria-expanded", "true");
  await expect(secondPanel).toBeVisible();

  await second.click();
  await expect(second).toHaveAttribute("aria-expanded", "false");
  await expect(secondPanel).toBeHidden();
});

test("a 1280 px los pasos de About se ven abiertos y sin botones", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");

  await expect(page.locator("#about .about__step-panel:visible")).toHaveCount(
    3,
  );
  await expect(
    page.locator("#about").getByRole("button", { name: "Let's talk, babe" }),
  ).toHaveCount(0);
  await expect(
    page.locator("#about").getByRole("heading", { name: "Let's talk, babe" }),
  ).toBeVisible();
});
