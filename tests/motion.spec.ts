import { expect, test } from "@playwright/test";

test("the Hero enters in order and service cards reveal once", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1728, height: 900 });
  const animations: string[] = [];
  await page.exposeFunction("recordReveal", (key: string) => {
    animations.push(key);
  });
  await page.addInitScript(() => {
    document.addEventListener("animationstart", (event) => {
      if (event.animationName !== "content-enter") return;
      const element = event.target as HTMLElement;
      if (element.hasAttribute("data-hero-motion")) {
        void Reflect.get(
          window,
          "recordReveal",
        )(element.dataset.heroMotion || "heading");
      } else if (element.matches(".preview:first-child")) {
        void Reflect.get(window, "recordReveal")("service");
      }
    });
  });

  await page.goto("/");
  await expect.poll(() => animations).toEqual(["heading", "slogan", "action"]);
  const card = page.locator(".preview").first();
  await expect(card).toHaveCSS("opacity", "1");
  await card.scrollIntoViewIfNeeded();
  await expect
    .poll(() => animations)
    .toEqual(["heading", "slogan", "action", "service"]);
  await expect(card).toHaveCSS("translate", "none");
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(card).not.toBeInViewport();
  await card.scrollIntoViewIfNeeded();
  await expect(card).toBeInViewport();
  await expect(card).toHaveCSS("translate", "none");
  expect(animations.filter((entry) => entry === "service")).toHaveLength(1);
});

for (const mode of ["reduced", "no script", "no observer"] as const) {
  test(`service fragments show full content with ${mode}`, async ({
    browser,
    baseURL,
  }) => {
    const page = await browser.newPage({
      baseURL,
      viewport: { width: 393, height: 900 },
      javaScriptEnabled: mode !== "no script",
      reducedMotion: mode === "reduced" ? "reduce" : "no-preference",
    });
    try {
      if (mode === "no observer") {
        await page.addInitScript(() =>
          Reflect.deleteProperty(window, "IntersectionObserver"),
        );
      }
      await page.goto("/services/#same-day-crowns");
      const heading = page.locator("#same-day-crowns-heading");
      await expect(heading).toBeInViewport();
      await expect(heading.locator("..")).toHaveCSS("animation-name", "none");
      await expect(heading.locator("..")).toHaveCSS("opacity", "1");
    } finally {
      await page.close();
    }
  });
}

test("a service reached by a fragment is immediately readable in motion mode", async ({
  page,
}) => {
  await page.setViewportSize({ width: 393, height: 900 });
  await page.goto("/services/#same-day-crowns");
  const target = page.locator("#same-day-crowns");
  await expect(target.getByRole("heading", { level: 2 })).toBeInViewport();
  await expect(target.locator(".service-intro")).toHaveCSS("opacity", "1");
  await expect(target.locator(".service-intro")).toHaveCSS("translate", "none");
  await page.goto("/services/");
  await page
    .getByRole("navigation", { name: "Services overview" })
    .getByRole("link", { name: "Same-Day Crowns" })
    .click();
  await expect(page).toHaveURL("/services/#same-day-crowns");
  await expect(target.locator(".service-intro")).toHaveCSS("opacity", "1");
});
