import { expect, isClinicMapRequest, test } from "./map-fixture";

const sectionHeadings = {
  "preventive-dentistry": "Preventative Care",
  "restorative-dentistry": "Restorative Dentistry",
  "same-day-crowns": "Same-Day Crowns",
  "cosmetic-dentistry": "Cosmetic Dentistry",
  "smile-transitions": "Smile Transitions",
  "sports-guards": "Custom Sports Guards",
  "teeth-whitening": "Teeth Whitening",
};

test("Services overview and direct fragments reach all seven named sections", async ({
  page,
}) => {
  await page.setViewportSize({ width: 393, height: 793 });
  await page.goto("/services/");
  const overview = page.getByRole("navigation", { name: "Services overview" });
  await expect(overview.getByRole("link")).toHaveCount(7);
  for (const [id, heading] of Object.entries(sectionHeadings)) {
    const link = overview.getByRole("link", { name: heading, exact: true });
    await expect(link).toHaveAttribute("href", `#${id}`);
    await link.focus();
    await expect(link).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(`/services/#${id}`);
    const section = page.locator(`#${id}`);
    await expect(section).toBeFocused();
    await expect(
      section.getByRole("heading", { name: heading, exact: true, level: 2 }),
    ).toBeInViewport();

    await page.goto("about:blank");
    await page.goto(`/services/#${id}`);
    await expect(section.getByRole("heading", { level: 2 })).toBeInViewport();
  }
});

test("desktop restorative controls show each treatment from the keyboard", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1728, height: 900 });
  await page.goto("/services/#restorative-dentistry");
  const controls = page.getByRole("group", {
    name: "Restorative Treatment Options",
  });
  const buttons = controls.getByRole("button");
  await expect(buttons).toHaveCount(6);
  await expect(buttons.first()).toHaveAttribute("aria-pressed", "true");
  for (const button of await buttons.all()) {
    await button.focus();
    await page.keyboard.press("Space");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    const panel = page.locator(
      `#${await button.getAttribute("aria-controls")}`,
    );
    await expect(panel).toBeVisible();
    await expect(page.locator(".treatment-panel:visible")).toHaveCount(1);
  }
  await page.setViewportSize({ width: 393, height: 793 });
  await expect(controls).toBeHidden();
  await expect(page.locator(".treatment-panel:visible")).toHaveCount(6);
});

for (const width of [393, 768, 1024, 1728]) {
  test(`Services reflows and loads local artwork at ${width}px`, async ({
    page,
    baseURL,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("requestfailed", (request) => errors.push(request.url()));
    page.on("request", (request) => {
      if (
        new URL(request.url()).origin !== new URL(baseURL!).origin &&
        !isClinicMapRequest(request)
      )
        errors.push(request.url());
    });
    page.on("response", (response) => {
      if (!response.ok() && response.status() !== 304)
        errors.push(response.url());
    });
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/services/");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(
      "Our Services",
    );
    await expect(main.getByRole("heading", { level: 2 })).toHaveText([
      ...Object.values(sectionHeadings),
      "Schedule an Appointment or Request a Free Consultation",
    ]);
    const levels = await main
      .getByRole("heading")
      .evaluateAll((headings) =>
        headings.map((heading) => Number(heading.tagName.at(-1))),
      );
    expect(
      levels.every((level, index) => !index || level <= levels[index - 1] + 1),
    ).toBe(true);
    const images = main.getByRole("img");
    await expect(images).toHaveCount(10);
    for (const [index, image] of (await images.all()).entries()) {
      await expect(image).toHaveAttribute("alt", /\S/);
      await expect(image).toHaveAttribute(
        "loading",
        index === 0 ? "eager" : "lazy",
      );
      await expect(image).toHaveAttribute(
        "fetchpriority",
        index === 0 ? "high" : "low",
      );
      await expect(image).toHaveAttribute("width", /^\d+$/);
      await expect(image).toHaveAttribute("height", /^\d+$/);
      await image.scrollIntoViewIfNeeded();
      const source = await image.evaluate(async (element: HTMLImageElement) => {
        await element.decode();
        return element.currentSrc;
      });
      expect(new URL(source).pathname).toMatch(/^\/_astro\/.*\.webp$/);
    }
    const firstBooking = main
      .getByRole("link", { name: "Book an appointment" })
      .first();
    await expect(firstBooking).toHaveCSS("transition-duration", "0s, 0s");
    await firstBooking.focus();
    await page.keyboard.press("Enter");
    const appointment = page.locator("#services-appointment");
    await expect(appointment).toBeFocused();
    await expect(
      appointment.getByRole("button", { name: "Submit" }),
    ).toBeDisabled();
    await expect(
      appointment.getByRole("link", {
        name: "Contact us to request an appointment",
      }),
    ).toHaveAttribute("href", "/contact-us/");
    await expect(main.locator("form, input, textarea")).toHaveCount(0);
    const photograph = (await appointment.getByRole("img").boundingBox())!;
    const preview = (await appointment
      .getByRole("group", { name: "Appointment form preview" })
      .boundingBox())!;
    if (width >= 960)
      expect(photograph.x).toBeGreaterThan(preview.x + preview.width);
    else expect(photograph.y + photograph.height).toBeLessThan(preview.y);
    for (const scale of ["100%", "200%"]) {
      expect(
        await page.evaluate(async (size) => {
          document.documentElement.style.fontSize = size;
          await document.fonts.ready;
          return document.documentElement.scrollWidth;
        }, scale),
      ).toBe(width);
    }
    expect(errors).toEqual([]);
  });
}

test.describe("Services without JavaScript", () => {
  test.use({
    javaScriptEnabled: false,
    viewport: { width: 1728, height: 900 },
  });
  test("treatment descriptions and the contact alternative remain available", async ({
    page,
  }) => {
    await page.goto("/services/#restorative-dentistry");
    await expect(page.locator(".treatment-panel:visible")).toHaveCount(6);
    await page
      .getByRole("main")
      .getByRole("link", { name: "Book an appointment" })
      .nth(1)
      .click();
    await expect(
      page.getByRole("link", { name: "Contact us to request an appointment" }),
    ).toBeVisible();
  });
});
