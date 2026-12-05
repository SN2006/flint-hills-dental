import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/about-us/",
  "/services/",
  "/patient-forms/",
  "/contact-us/",
];
const mobileViewport = { width: 393, height: 793 };
const desktopViewport = { width: 1728, height: 900 };

test("shared desktop contact links, brand links and favicon resolve", async ({
  page,
  request,
}) => {
  await page.setViewportSize(desktopViewport);
  await page.goto("/services/");
  const header = page.getByRole("banner");
  const footer = page.getByRole("contentinfo");

  await expect(
    header.getByRole("link", { name: "(785) 321-3455" }),
  ).toHaveAttribute("href", "tel:+17853213455");
  await expect(
    header.getByText("Mon - Thur: 8:30AM - 5:00PM").filter({ visible: true }),
  ).toBeVisible();
  await expect(footer.getByText("5:00pm", { exact: false })).toHaveCount(4);
  await expect(
    footer.getByRole("link", { name: "(785) 321-3455" }),
  ).toHaveAttribute("href", "tel:+17853213455");
  await expect(
    footer.getByRole("link", { name: "(785) 321-3466" }),
  ).toHaveAttribute("href", "tel:+17853213466");

  await header.getByRole("link", { name: "Book an appointment" }).click();
  await expect(page).toHaveURL("/contact-us/");
  await header
    .getByRole("link", { name: "Flint Hills Dental PA home" })
    .click();
  await expect(page).toHaveURL("/");
  await footer.getByRole("link", { name: "Visit & Contact" }).click();
  await expect(page).toHaveURL("/contact-us/");
  await footer
    .getByRole("link", { name: "Flint Hills Dental PA home" })
    .click();
  await expect(page).toHaveURL("/");

  const icon = page.locator('head link[rel="icon"]');
  await expect(icon).toHaveAttribute("sizes", "64x64");
  const href = await icon.getAttribute("href");
  expect(href).toMatch(/^\/_astro\/brand-favicon\..*\.png$/);
  const iconResponse = await request.get(href!);
  expect(iconResponse.status()).toBe(200);
  expect(iconResponse.headers()["content-type"]).toContain("image/png");
});

test("mobile menu supports keyboard entry, containment, dismissal and navigation", async ({
  page,
}) => {
  await page.setViewportSize(mobileViewport);
  await page.goto("/");

  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toHaveCSS("clip-path", "none");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();

  const trigger = page.getByRole("button", {
    name: "Open menu",
    includeHidden: true,
  });
  await expect(trigger).toHaveAttribute("aria-controls", "mobile-menu");
  await trigger.focus();
  await page.keyboard.press("Enter");
  const menu = page.getByRole("dialog", { name: "Main menu" });
  const close = menu.getByRole("button", { name: "Close menu" });
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(menu).toBeVisible();
  await expect(close).toBeFocused();
  expect(await menu.evaluate((dialog) => dialog.matches(":modal"))).toBe(true);
  await expect(page.locator("html")).toHaveCSS("overflow-y", "hidden");
  await expect(
    menu.getByRole("link", { name: "Home", exact: true }),
  ).toHaveAttribute("aria-current", "page");

  await page.keyboard.press("Tab");
  await expect(
    menu.getByRole("link", { name: "Home", exact: true }),
  ).toBeFocused();
  const last = menu.getByRole("link", { name: "Contact Us", exact: true });
  const first = menu.getByRole("button", { name: "Show next clinic detail" });
  await last.focus();
  await page.keyboard.press("Tab");
  await expect(first).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(last).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
  await expect(page.locator("html")).toHaveCSS("overflow-y", "visible");

  await trigger.click();
  await close.click();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await menu.getByRole("link", { name: "About Us" }).click();
  await expect(page).toHaveURL("/about-us/");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.click();
  await expect(menu.getByRole("link", { name: "About Us" })).toHaveAttribute(
    "aria-current",
    "page",
  );

  await page.setViewportSize({ width: 1152, height: 793 });
  await expect(menu).toBeHidden();
  const desktopCurrent = page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "About", exact: true });
  await expect(desktopCurrent).toBeFocused();
  await expect(desktopCurrent).toHaveAttribute("aria-current", "page");
  await page.setViewportSize(mobileViewport);
  await expect(trigger).toBeVisible();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("mobile Info Bar cycles on request and shares selection with the menu", async ({
  page,
}) => {
  await page.setViewportSize(mobileViewport);
  await page.goto("/");
  const variants = page.locator("#header-clinic-details");
  const currentDetail = variants.locator("[data-current]");
  const next = page.getByRole("button", { name: "Show next clinic detail" });
  await expect(currentDetail).toContainText("104 S. Desmet Ln");
  await page.evaluate(() => document.fonts.ready);
  const originalHeight = (await variants.boundingBox())?.height;

  await next.focus();
  await page.keyboard.press("Enter");
  await expect(currentDetail).toHaveAttribute("href", "tel:+17853213455");
  await expect(page.getByRole("status")).toHaveText("(785) 321-3455");
  await next.click();
  await expect(currentDetail).toContainText("5:00PM");
  expect((await variants.boundingBox())?.height).toBe(originalHeight);

  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("dialog", { name: "Main menu" });
  await expect(
    menu.locator("#menu-clinic-details [data-current]"),
  ).toContainText("5:00PM");
  await menu.getByRole("button", { name: "Show next clinic detail" }).click();
  await expect(menu.getByRole("status")).toContainText("104 S. Desmet Ln");
  await menu.getByRole("button", { name: "Close menu" }).click();
  await expect(currentDetail).toContainText("104 S. Desmet Ln");
});

test("shared shell reflows and uses only healthy local resources", async ({
  page,
  baseURL,
}) => {
  const errors: string[] = [];
  const origin = new URL(baseURL!).origin;
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("requestfailed", (request) => {
    // Navigating can cancel a lazy image from the previous page. Current images
    // still have to decode, and HTTP failures are checked below.
    if (
      request.resourceType() === "image" &&
      new URL(request.url()).origin === origin &&
      request.failure()?.errorText === "net::ERR_ABORTED"
    ) {
      return;
    }
    errors.push(request.url());
  });
  page.on("response", (response) => {
    if (!response.ok() && response.status() !== 304)
      errors.push(response.url());
    if (new URL(response.url()).origin !== origin) errors.push(response.url());
  });

  for (const width of [320, 393, 768, 1024, 1152, 1728]) {
    // Resize away from a responsive picture before starting the next navigation.
    await page.goto("about:blank");
    await page.setViewportSize({ width, height: 793 });
    for (const route of routes) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      await page
        .locator('main img:not([loading="lazy"]):visible')
        .evaluateAll((images) =>
          Promise.all(
            images.map((image) => (image as HTMLImageElement).decode()),
          ),
        );
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth,
        ),
        `${route} at ${width}px`,
      ).toBe(true);
    }

    await page.evaluate(() =>
      document.documentElement.style.setProperty("font-size", "200%"),
    );
    await page.evaluate(() => document.fonts.ready);
    await page
      .locator('main img:not([loading="lazy"]):visible')
      .evaluateAll((images) =>
        Promise.all(
          images.map((image) => (image as HTMLImageElement).decode()),
        ),
      );
    await expect(page.locator("body")).toHaveCSS("font-size", "32px");
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
    ).toBe(true);
  }

  await page.goto("about:blank");
  await page.setViewportSize(mobileViewport);
  await page.goto("/");
  await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
  await page.evaluate(() =>
    Promise.all(
      Array.from(
        document.querySelectorAll<HTMLImageElement>("footer img"),
        (image) => image.decode(),
      ),
    ),
  );
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("dialog", { name: "Main menu" });
  await menu.evaluate((dialog) =>
    Promise.all(
      Array.from(dialog.querySelectorAll("img"), (image) => image.decode()),
    ),
  );
  expect(
    await menu.evaluate((dialog) => dialog.scrollWidth <= dialog.clientWidth),
  ).toBe(true);
  await page.evaluate(() =>
    document.documentElement.style.setProperty("font-size", "200%"),
  );
  expect(
    await menu.evaluate((dialog) => dialog.scrollWidth <= dialog.clientWidth),
  ).toBe(true);
  expect(errors).toEqual([]);
});

test("shared motion follows the reduced-motion preference", async ({
  page,
}) => {
  await page.setViewportSize(desktopViewport);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const appointment = page
    .getByRole("banner")
    .getByRole("link", { name: "Book an appointment" });
  await expect(appointment).toHaveCSS(
    "transition-duration",
    "0.2s, 0.2s, 0.2s",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(appointment).toHaveCSS("transition-duration", "0s, 0s, 0s");
  await page.setViewportSize(mobileViewport);
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("dialog", { name: "Main menu" });
  await expect(menu).toBeVisible();
  expect(
    await menu.evaluate(
      (dialog) => dialog.getAnimations({ subtree: true }).length,
    ),
  ).toBe(0);
});

test.describe("JavaScript unavailable", () => {
  test.use({ javaScriptEnabled: false, viewport: mobileViewport });

  test("mobile navigation and the address remain available", async ({
    page,
  }) => {
    await page.goto("/");
    const navigation = page.getByRole("navigation", { name: "Primary" });
    await expect(navigation.getByRole("link")).toHaveCount(5);
    await expect(
      page.locator("#header-clinic-details [data-current]"),
    ).toContainText("104 S. Desmet Ln");
    await expect(page.getByRole("button", { name: "Open menu" })).toBeHidden();
    await navigation.getByRole("link", { name: "Patient Forms" }).click();
    await expect(page).toHaveURL("/patient-forms/");
    await expect(
      navigation.getByRole("link", { name: "Patient Forms" }),
    ).toHaveAttribute("aria-current", "page");
  });
});
