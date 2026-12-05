import { expect, isClinicMapRequest, test } from "./map-fixture";

test("the public preview has no appointment endpoint", async ({ request }) => {
  const path = "/api/appointment-requests";
  expect((await request.get(path)).status()).toBe(404);
  expect((await request.post(path, { data: {} })).status()).toBe(404);
});

const fragments = [
  "preventive-dentistry",
  "cosmetic-dentistry",
  "same-day-crowns",
  "smile-transitions",
  "sports-guards",
  "teeth-whitening",
];

const serviceTitles = [
  "Preventative Care",
  "Cosmetic Dentistry",
  "Same day crowns",
  "Smile transitions",
  "Sports Guard",
  "Teeth whitening",
];

test("six ordered service previews lead to their Services sections", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1728, height: 900 });
  await page.goto("/");

  const section = page.getByRole("region", { name: "Our services" });
  const cards = section.getByRole("listitem");
  await expect(cards).toHaveCount(6);
  for (const [index, title] of serviceTitles.entries()) {
    const card = cards.nth(index);
    await expect(card.getByRole("heading", { level: 3 })).toHaveAccessibleName(
      title,
    );
    await expect(card.getByRole("img")).toHaveCount(2);
    await expect(
      card.getByRole("link", { name: `Explore now for ${title}` }),
    ).toHaveAttribute("href", `/services/#${fragments[index]}`);
  }

  const explore = section.getByRole("link", {
    name: "Explore now for Preventative Care",
  });
  await explore.focus();
  await expect(explore).toBeFocused();
  await expect(explore).toHaveCSS("outline-style", "solid");
  await expect(explore).toHaveCSS("transition-duration", "0.2s, 0.2s, 0.2s");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/services/#preventive-dentistry");
  await expect(page.locator("#preventive-dentistry")).toBeFocused();
  for (const [index, title] of serviceTitles.entries()) {
    await page.goto("/");
    await section
      .getByRole("link", { name: `Explore now for ${title}` })
      .click();
    await expect(page).toHaveURL(`/services/#${fragments[index]}`);
    await expect(
      page.locator(`#${fragments[index]}`).getByRole("heading", { level: 2 }),
    ).toBeInViewport();
  }
});

for (const width of [393, 1728]) {
  test(`Home below-fold images load locally and keep their layout at ${width}px`, async ({
    baseURL,
    page,
  }) => {
    const requests: string[] = [];
    const errors: string[] = [];
    const origin = new URL(baseURL!).origin;
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("requestfailed", (request) => errors.push(request.url()));
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (url.origin !== origin && !isClinicMapRequest(request))
        errors.push(url.href);
      if (request.resourceType() === "image") requests.push(url.pathname);
    });
    page.on("response", (response) => {
      if (!response.ok() && response.status() !== 304)
        errors.push(response.url());
    });

    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    expect(requests.some((path) => path.includes("/home-appointment."))).toBe(
      false,
    );

    const services = page.getByRole("region", { name: "Our services" });
    const appointment = page.getByRole("region", {
      name: "Scheduling your child's first appointment",
    });
    const photograph = appointment.getByRole("img", {
      name: "A dental professional demonstrates brushing on a dental model",
    });
    const images = await services.getByRole("img").all();
    expect(images).toHaveLength(12);
    for (const image of [...images, photograph]) {
      await expect(image).toHaveAttribute("alt", /\S/);
      await expect(image).toHaveAttribute("loading", "lazy");
      await expect(image).toHaveAttribute("fetchpriority", "low");
      await expect(image).toHaveAttribute("width", /^\d+$/);
      await expect(image).toHaveAttribute("height", /^\d+$/);
      await image.scrollIntoViewIfNeeded();
      const source = await image.evaluate(async (element: HTMLImageElement) => {
        await element.decode();
        return element.currentSrc;
      });
      expect(new URL(source).pathname).toMatch(/^\/_astro\/.*\.webp$/);
    }

    expect(
      requests.filter((path) => path.includes("/home-appointment.")),
    ).toHaveLength(1);
    const fields = appointment.getByRole("list", {
      name: "Required appointment fields",
    });
    const name = (await fields.getByRole("listitem").nth(0).boundingBox())!;
    const phone = (await fields.getByRole("listitem").nth(1).boundingBox())!;
    const form = (await appointment
      .getByRole("group", { name: "Appointment form preview" })
      .boundingBox())!;
    const photo = (await photograph.boundingBox())!;
    expect(phone.y === name.y).toBe(width === 1728);
    expect(photo.y).toBeGreaterThan(form.y + form.height);
    expect(errors).toEqual([]);
  });
}

test.describe("Appointment preview with JavaScript unavailable", () => {
  test.use({
    javaScriptEnabled: false,
    reducedMotion: "reduce",
    viewport: { width: 393, height: 793 },
  });

  test("the required labels are visible and Contact Us is the appointment action", async ({
    page,
  }) => {
    await page.goto("/");
    const preview = page.getByRole("group", {
      name: "Appointment form preview",
    });
    const labels = preview.getByRole("list", {
      name: "Required appointment fields",
    });
    await expect(labels.getByRole("listitem")).toHaveText([
      "Your Name *",
      "Phone number *",
      "Email *",
      "Message *",
    ]);
    await expect(
      page.locator(
        "form, input, textarea, select, [contenteditable=true], button[type=submit]",
      ),
    ).toHaveCount(0);
    await expect(
      preview.getByRole("button", { name: "Submit" }),
    ).toBeDisabled();
    await expect(
      preview.getByText("Online appointment requests are unavailable.", {
        exact: false,
      }),
    ).toBeVisible();
    const serviceLink = page.getByRole("link", {
      name: "Explore now for Preventative Care",
    });
    await expect(serviceLink).toHaveCSS("transition-duration", "0s, 0s, 0s");

    await page
      .getByRole("link", { name: "Explore now for Teeth whitening" })
      .focus();
    await page.keyboard.press("Tab");
    const contact = preview.getByRole("link", {
      name: "Contact us to request an appointment",
    });
    await expect(contact).toBeFocused();
    await expect(contact).toHaveCSS("outline-style", "solid");
    const navigation = page.waitForRequest(
      (request) =>
        new URL(request.url()).pathname === "/contact-us/" &&
        request.isNavigationRequest(),
    );
    await page.keyboard.press("Enter");
    const request = await navigation;
    expect(request.method()).toBe("GET");
    expect(new URL(request.url()).search).toBe("");
    await expect(page).toHaveURL("/contact-us/");
  });
});
