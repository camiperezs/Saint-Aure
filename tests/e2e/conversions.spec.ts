import type { Page } from "@playwright/test";
import { site } from "../../src/config/site";
import { expect, setStorage, test } from "./fixtures";

async function trackedEvents(page: Page) {
  return page.evaluate(() =>
    (window.dataLayer ?? [])
      .map((entry) => Array.from(entry as ArrayLike<unknown>))
      .filter((entry) => entry[0] === "event")
      .map((entry) => ({ name: entry[1], params: entry[2] })),
  );
}

async function preventNavigation(page: Page) {
  await page.evaluate(() => {
    document.addEventListener("click", (event) => event.preventDefault(), {
      capture: true,
    });
  });
}

test("tracks contact and CTA clicks after consent", async ({ page }) => {
  test.skip(!site.analytics, "Analytics is not configured for this site");

  await setStorage(page, "cookie-consent", "granted");
  await page.goto("/");
  await preventNavigation(page);

  const phone = page.locator('a[href^="tel:"]').first();
  test.skip((await phone.count()) === 0, "No phone link on this page");
  await phone.click();

  const cta = page.locator("main a.button").first();
  const ctaText = (await cta.textContent())?.trim();
  await cta.click();

  const events = await trackedEvents(page);

  expect(events).toContainEqual({
    name: "contact_click",
    params: { method: "phone", section: expect.any(String) },
  });
  expect(events).toContainEqual(
    expect.objectContaining({
      name: "cta_click",
      params: expect.objectContaining({
        link_text: ctaText,
        section: expect.any(String),
      }),
    }),
  );
});

test("does not track anything without consent", async ({ page }) => {
  await setStorage(page, "cookie-consent", "denied");
  await page.goto("/");
  await preventNavigation(page);

  await page.locator("main a.button").first().click();

  expect(await trackedEvents(page)).toEqual([]);
});

test("tracks the section of each WhatsApp click", async ({ page }) => {
  test.skip(!site.analytics, "Analytics is not configured for this site");

  await setStorage(page, "cookie-consent", "granted");
  await page.goto("/");
  await preventNavigation(page);

  const link = page.locator('main a[href^="https://wa.me/"]').first();
  test.skip((await link.count()) === 0, "No WhatsApp link in the sections");

  const expected = await link.evaluate(
    (element) =>
      element.closest("section")?.id ||
      (element.closest(".hero") ? "hero" : "other"),
  );

  await link.scrollIntoViewIfNeeded();
  await link.click();

  expect(await trackedEvents(page)).toContainEqual({
    name: "contact_click",
    params: { method: "whatsapp", section: expected },
  });
});

test("tracks each section once when it comes into view", async ({ page }) => {
  test.skip(!site.analytics, "Analytics is not configured for this site");

  await setStorage(page, "cookie-consent", "granted");
  await page.goto("/");

  const sections = await page
    .locator("main > section")
    .evaluateAll((nodes) =>
      nodes.map(
        (node) =>
          node.id || (node.classList.contains("hero") ? "hero" : "other"),
      ),
    );

  for (const name of sections) {
    const target = name === "hero" ? ".hero" : `main > section[id="${name}"]`;
    await page.locator(target).scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
  }

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator("main > section").first().scrollIntoViewIfNeeded();

  const views = (await trackedEvents(page))
    .filter((event) => event.name === "section_view")
    .map((event) => (event.params as { section: string }).section);

  expect([...new Set(views)].sort()).toEqual([...new Set(sections)].sort());
  expect(views.length).toBe(new Set(views).size);
});

test("does not track section views without consent", async ({ page }) => {
  await setStorage(page, "cookie-consent", "denied");
  await page.goto("/");
  await page.locator("main > section").last().scrollIntoViewIfNeeded();

  expect(await trackedEvents(page)).toEqual([]);
});
