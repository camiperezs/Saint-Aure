import { expect, test } from "./fixtures";

for (const width of [320, 360, 412, 768, 1024, 1440]) {
  test(`has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );

    expect(overflow).toBe(0);
  });
}

for (const width of [320, 360, 768, 1024, 1440]) {
  test(`About does not overflow its section at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    const overflow = await page.locator("#about").evaluate((section) => {
      const limit = section.getBoundingClientRect().right;
      const clipped = (element: Element) => {
        for (
          let parent = element.parentElement;
          parent && parent !== section;
          parent = parent.parentElement
        ) {
          if (getComputedStyle(parent).overflowX !== "visible") return true;
        }
        return false;
      };
      return [...section.querySelectorAll("*")]
        .filter((element) => !clipped(element))
        .filter((element) => element.getBoundingClientRect().right > limit + 1)
        .map((element) => element.className || element.tagName);
    });

    expect(overflow).toEqual([]);
  });
}

for (const width of [640, 820]) {
  test(`About puts the photo beside the steps at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1180 });
    await page.goto("/");

    const layout = await page.evaluate(() => {
      const photo = document.querySelector(".about__photo");
      const steps = document.querySelector(".about__steps");
      if (!photo || !steps) return null;
      const a = photo.getBoundingClientRect();
      const b = steps.getBoundingClientRect();
      return { beside: a.right <= b.left, sameRow: a.top === b.top };
    });

    expect(layout).toEqual({ beside: true, sameRow: true });
  });
}

for (const width of [360, 820, 1024, 1280]) {
  test(`Gallery Instagram handle stays on one line at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");

    const fit = await page.locator(".gallery__more").evaluate((card) => {
      const handle = card.querySelector(".gallery__handle");
      if (!handle) return null;
      const lineHeight = parseFloat(getComputedStyle(handle).lineHeight);
      const box = handle.getBoundingClientRect();
      const limit = card.getBoundingClientRect();
      return {
        oneLine: box.height < lineHeight * 1.6,
        inside: box.right <= limit.right + 1,
      };
    });

    expect(fit).toEqual({ oneLine: true, inside: true });
  });
}

for (const width of [320, 390, 768, 900, 1024, 1280]) {
  test(`floating button leaves the footer links clear at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(300);

    const covered = await page.evaluate(() => {
      const button = document
        .querySelector(".whatsapp-floating")
        ?.getBoundingClientRect();
      if (!button) return ["no floating button"];
      return [...document.querySelectorAll("footer a, footer button")]
        .filter((element) => {
          const box = element.getBoundingClientRect();
          return (
            box.left < button.right &&
            box.right > button.left &&
            box.top < button.bottom &&
            box.bottom > button.top
          );
        })
        .map((element) => element.textContent?.trim());
    });

    expect(covered).toEqual([]);
  });

  test(`header items stay on one row without overlapping at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");

    const layout = await page.evaluate(() => {
      const box = (selector: string) =>
        document.querySelector(selector)?.getBoundingClientRect();
      const header = box(".header");
      if (!header) return null;
      const parts = [".header__brand", ".header__nav", ".header__actions"]
        .map((selector) => box(selector))
        .filter((part) => part && part.width > 0) as DOMRect[];
      const overlaps = parts.some((part, index) =>
        parts
          .slice(index + 1)
          .some((next) => part.right > next.left && next.right > part.left),
      );
      return {
        height: header.height,
        overlaps,
        overflow: parts.some((part) => part.right > header.right),
      };
    });

    expect(layout).toEqual({
      height: expect.any(Number),
      overlaps: false,
      overflow: false,
    });
    expect(layout?.height).toBeLessThanOrEqual(80);
  });
}

test("skip link moves focus to the main content", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Keyboard navigation is tested on desktop");
  await page.goto("/");

  await page.keyboard.press("Tab");
  const skipLink = page.locator(".skip-link");
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();

  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

test("mobile menu opens, closes with Escape and on navigation", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "The collapsible menu only exists on small screens");
  await page.goto("/");

  const button = page.locator("[data-menu-button]");
  const navigation = page.locator(".header__nav");

  await expect(navigation).toBeHidden();
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await expect(navigation).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(button).toBeFocused();

  await button.click();
  await navigation.getByRole("link").first().click();
  await expect(button).toHaveAttribute("aria-expanded", "false");
});

test("desktop navigation is visible without a menu button", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Desktop layout only");
  await page.goto("/");

  await expect(page.locator(".header__nav")).toBeVisible();
  await expect(page.locator("[data-menu-button]")).toBeHidden();
});

for (const [width, height] of [
  [1280, 593],
  [1366, 768],
  [1920, 1080],
  [1024, 600],
  [820, 1180],
  [390, 844],
  [360, 640],
]) {
  test(`sections keep the same distance between them at ${width}×${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");

    const paddings = await page.evaluate(() => {
      const read = (selector: string, side: "Top" | "Bottom") => {
        const element = document.querySelector(selector);
        if (!element) return -1;
        const style = getComputedStyle(element);
        return parseFloat(style[`padding${side}`]);
      };
      const sections = ["#about", "#services", "#stats", "#gallery", "#cta"];
      return [
        ...sections.flatMap((selector) => [
          read(selector, "Top"),
          read(selector, "Bottom"),
        ]),
      ];
    });

    expect(paddings.every((value) => value > 0)).toBe(true);
    expect(new Set(paddings.map((value) => Math.round(value))).size).toBe(1);
  });
}

test("Google reviews link opens in a new tab safely", async ({ page }) => {
  await page.goto("/");

  const link = page.locator(".testimonials-summary a");

  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("rel", /noopener/);
  await expect(link).toHaveAttribute(
    "href",
    /^https:\/\/search\.google\.com\/local\/reviews/,
  );
});

test("Testimonials stay between Gallery and Cta with alternating backgrounds", async ({
  page,
}) => {
  await page.goto("/");

  const order = await page.evaluate(() =>
    [...document.querySelectorAll("main > section[data-alt], footer")].map(
      (element) => ({
        id: element.id || element.tagName.toLowerCase(),
        alt: element.getAttribute("data-alt"),
      }),
    ),
  );

  const ids = order.map((item) => item.id);
  expect(ids.indexOf("testimonials")).toBe(ids.indexOf("gallery") + 1);
  expect(ids.indexOf("cta")).toBe(ids.indexOf("testimonials") + 1);
  order.slice(1).forEach((item, index) => {
    expect(item.alt).not.toBe(order[index]?.alt);
  });
});
