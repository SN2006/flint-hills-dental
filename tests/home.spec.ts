import { expect, isClinicMapRequest, test } from "./map-fixture";

test("Home headings, metrics, and keyboard CTA destinations", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1728, height: 900 });
  await page.goto("/");

  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(main.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "Welcome to Flint Hills Dental PA",
  );
  await expect(main.getByRole("heading", { level: 2 })).toHaveText([
    "Welcome to our practice!",
    "Why do we do dentistry?",
    "Our services",
    "Scheduling your child's first appointment",
    "Leave a review",
    "New Senior Discount at Flint Hills Dental PA!",
  ]);
  await expect(main.locator("dt")).toHaveText([
    "Years of experience",
    "Happy patients",
    "Google rating",
    "Treatments yearly",
  ]);
  await expect(main.locator("dd strong")).toHaveText([
    "20+",
    "2000+",
    "5.0",
    "2500+",
  ]);
  await expect(
    main
      .getByRole("list", { name: "Practice highlights" })
      .getByRole("listitem"),
  ).toHaveCount(4);
  await expect(
    main.getByRole("link", { name: "(785) 321-3455" }),
  ).toHaveAttribute("href", "tel:+17853213455");
  await expect(main.getByText("Family Dentistry · For Ages 5+")).toBeHidden();

  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(main).toBeFocused();
  await page.keyboard.press("Tab");
  const appointment = main.getByRole("link", { name: "Book an appointment" });
  await expect(appointment).toBeFocused();
  await expect(appointment).toHaveCSS("outline-style", "solid");
  await expect(appointment).toHaveCSS("transition-duration", "0.2s, 0.2s");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/contact-us/");

  await page.goto("/");
  const learnMore = main.getByRole("link", { name: "Know more" });
  await learnMore.focus();
  await expect(learnMore).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/about-us/");
});

for (const { width, artwork } of [
  { width: 393, artwork: "mobile" },
  { width: 1728, artwork: "desktop" },
]) {
  test(`Home requests one eager Hero artwork at ${width}px`, async ({
    baseURL,
    page,
  }) => {
    const heroRequests: string[] = [];
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("requestfailed", (request) => errors.push(request.url()));
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (
        url.origin !== new URL(baseURL!).origin &&
        !isClinicMapRequest(request)
      )
        errors.push(url.href);
      if (/\/_astro\/hero-(desktop|mobile)\./.test(url.pathname)) {
        heroRequests.push(url.pathname);
      }
    });

    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const main = page.getByRole("main");
    const hero = main.locator("picture img");
    await expect(hero).toHaveAttribute("alt", "");
    await expect(hero).toHaveAttribute("loading", "eager");
    await expect(hero).toHaveAttribute("fetchpriority", "high");
    await expect(hero).toHaveAttribute("width", /^\d+$/);
    await expect(hero).toHaveAttribute("height", /^\d+$/);

    const practice = main.getByRole("img", {
      name: "Models of a tooth and a dental implant beside a dental mirror",
    });
    const philosophy = main.getByRole("img", {
      name: "A gloved hand rinsing a clear dental aligner under running water",
    });
    await expect(main.getByRole("img")).toHaveCount(16);
    for (const image of [hero, practice, philosophy]) {
      await image.scrollIntoViewIfNeeded();
      const currentSrc = await image.evaluate(
        async (element: HTMLImageElement) => {
          await element.decode();
          return element.currentSrc;
        },
      );
      expect(new URL(currentSrc).pathname).toMatch(/^\/_astro\/.*\.webp$/);
    }

    expect(heroRequests).toHaveLength(1);
    expect(heroRequests[0]).toContain(`/hero-${artwork}.`);
    expect(errors).toEqual([]);
  });
}

test("Home reflows at reference and intermediate widths and at 200% text size", async ({
  page,
}) => {
  for (const width of [320, 393, 768, 1024, 1152, 1728]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const main = page.getByRole("main");
    const appointment = main.getByRole("link", { name: "Book an appointment" });
    const slogan = main.getByText("Healthy Smiles.", { exact: true });
    const appointmentBox = (await appointment.boundingBox())!;
    const sloganBox = (await slogan.boundingBox())!;
    expect(sloganBox.y > appointmentBox.y).toBe(width < 640);

    for (const textSize of ["100%", "200%"]) {
      await page.evaluate((size) => {
        document.documentElement.style.fontSize = size;
      }, textSize);
      await expect(page.locator("body")).toHaveCSS(
        "font-size",
        textSize === "100%" ? "16px" : "32px",
      );
      await expect(main.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(appointment).toBeVisible();
      await expect(main.getByRole("link", { name: "Know more" })).toBeVisible();
      expect(
        await page.evaluate(() => {
          const root = document.documentElement;
          return root.scrollWidth <= root.clientWidth;
        }),
        `${width}px at ${textSize} text size`,
      ).toBe(true);
    }
  }
});

test.describe("Home with JavaScript unavailable", () => {
  test.use({
    javaScriptEnabled: false,
    reducedMotion: "reduce",
    viewport: { width: 393, height: 793 },
  });

  test("content, mobile age detail and CTAs work with reduced motion", async ({
    page,
  }) => {
    await page.goto("/");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading")).toHaveCount(13);
    await expect(
      main.getByRole("list", { name: "Practice highlights" }),
    ).toBeHidden();
    await expect(
      main.getByText("Family Dentistry · For Ages 5+"),
    ).toBeVisible();
    const appointment = main.getByRole("link", { name: "Book an appointment" });
    const learnMore = main.getByRole("link", { name: "Know more" });
    await expect(appointment).toHaveCSS("transition-duration", "0s, 0s");
    await expect(learnMore).toHaveCSS("transition-duration", "0s, 0s");
    await appointment.click();
    await expect(page).toHaveURL("/contact-us/");
    await page.goBack();
    await learnMore.click();
    await expect(page).toHaveURL("/about-us/");
  });
});
