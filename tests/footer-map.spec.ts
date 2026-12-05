import { clinicMap } from "../src/data/clinic";
import { expect, isClinicMapRequest, test } from "./map-fixture";

const mapTitle = "Google Maps location for Flint Hills Dental PA";
const directions = "Get directions in Google Maps";
const destination =
  "Flint Hills Dental PA, 104 S. Desmet Ln, Saint Marys, Kansas 66536, United States";

test("the shared footer renders the clinic map and directions on every route", async ({
  page,
}) => {
  for (const path of [
    "/",
    "/about-us/",
    "/services/",
    "/patient-forms/",
    "/contact-us/",
    "/missing-page/",
  ]) {
    await page.goto(path);
    const footer = page.getByRole("contentinfo");
    const frame = footer.getByTitle(mapTitle);
    await expect(frame).toHaveCount(1);
    await expect(frame).toHaveAttribute("loading", "lazy");
    await expect(frame).toHaveAttribute("referrerpolicy", "no-referrer");
    const embed = new URL((await frame.getAttribute("src"))!);
    expect(embed.origin + embed.pathname).toBe(
      "https://www.google.com/maps/embed",
    );
    expect([...embed.searchParams.keys()]).toEqual(["pb"]);
    expect(embed.searchParams.get("pb")).toContain(
      "0x87be5f53ad4f0181:0xc1da18ab8a56bc6f",
    );
    const link = footer.getByRole("link", { name: directions });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("rel", "noreferrer");
    const url = new URL((await link.getAttribute("href"))!);
    expect(url.origin + url.pathname).toBe("https://www.google.com/maps/dir/");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      api: "1",
      destination,
    });
  }
});

for (const width of [393, 1728]) {
  test(`the map defers its request, reserves space and supports keyboard focus at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const requests: string[] = [];
    page.on("request", (request) => {
      if (isClinicMapRequest(request)) requests.push(request.url());
    });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const footer = page.getByRole("contentinfo");
    const map = footer.locator(".directions-map");
    await expect(map).toBeAttached();
    const before = (await map.boundingBox())!;
    expect(before.y).toBeGreaterThan(3000);
    expect(requests).toEqual([]);
    expect(before.width).toBeCloseTo(width === 393 ? 333 : 466, 0);
    expect(before.height).toBeCloseTo(width === 393 ? 214 : 261, 0);
    await map.scrollIntoViewIfNeeded();
    const control = footer.frameLocator("iframe").getByRole("button", {
      name: "Map control stub",
    });
    await expect(control).toBeVisible();
    expect(requests).toEqual([clinicMap.embedUrl]);
    expect(await map.boundingBox()).toMatchObject({
      x: before.x,
      width: before.width,
      height: before.height,
    });
    await footer.getByRole("link", { name: "(785) 321-3466" }).focus();
    await page.keyboard.press("Tab");
    await expect(control).toBeFocused();
    await expect(control).not.toHaveCSS("outline-style", "none");
    await page.keyboard.press("Tab");
    const link = footer.getByRole("link", { name: directions });
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS("outline-style", "solid");
    expect(
      await footer.evaluate(
        (element) => element.getAnimations({ subtree: true }).length,
      ),
    ).toBe(0);
  });
}

for (const javaScriptEnabled of [true, false]) {
  test(`directions work with the embed blocked and JavaScript ${javaScriptEnabled ? "enabled" : "disabled"}`, async ({
    browser,
    baseURL,
  }) => {
    const context = await browser.newContext({
      baseURL,
      javaScriptEnabled,
      viewport: { width: 393, height: 793 },
    });
    try {
      const page = await context.newPage();
      await page.route(clinicMap.embedUrl, (route) =>
        route.abort("blockedbyclient"),
      );
      await page.route(clinicMap.directionsUrl, (route) =>
        route.fulfill({
          contentType: "text/plain",
          body: "Directions destination",
        }),
      );
      const blocked = page.waitForEvent("requestfailed", {
        predicate: isClinicMapRequest,
      });
      await page.goto("/contact-us/");
      const footer = page.getByRole("contentinfo");
      const link = footer.getByRole("link", { name: directions });
      await link.scrollIntoViewIfNeeded();
      expect((await blocked).failure()?.errorText).toBe(
        "net::ERR_BLOCKED_BY_CLIENT",
      );
      await expect(
        footer.getByText("104 S. Desmet Ln,", { exact: false }),
      ).toBeVisible();
      await link.click();
      await expect(page).toHaveURL(clinicMap.directionsUrl);
    } finally {
      await context.close();
    }
  });
}
