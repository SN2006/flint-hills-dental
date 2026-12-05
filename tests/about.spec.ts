import { expect, isClinicMapRequest, test } from "./map-fixture";

const profiles = [
  ["Dr. Antoinette Cancelada", "D.D.S, CEO"],
  ["Brian", "DA, Medit Tech & Treatment Coordinator"],
  ["Martha", "RDA, Cerec and Medit Tech"],
  ["Peter", "Dental Assistant"],
  ["Emily", "Dental Assistant"],
  ["Amara", "Scheduler & Insurance Coordinator"],
  ["Jesica", "Insurance Coordinator"],
];

const appointmentHeading =
  "Schedule an Appointment or Request a Free Consultation";

test("About Us presents the complete practice and staff content", async ({
  page,
}) => {
  await page.goto("/about-us/");
  await expect(page).toHaveTitle("About Us | Flint Hills Dental");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /Flint Hills Dental team/,
  );
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1 })).toHaveText("About Us");
  await expect(main.getByRole("heading", { level: 2 })).toHaveText([
    "Our vision",
    "Our mission",
    "Meet our team",
    appointmentHeading,
  ]);
  const values = main.locator("dl[aria-label='Practice values']");
  await expect(values.locator("dt")).toHaveText([
    "Fidelity",
    "Innovation",
    "Autonomy",
    "Transparency",
  ]);
  await expect(main.getByRole("heading", { level: 3 })).toHaveText(
    profiles.map(([name]) => name),
  );
  for (const [name, role] of profiles) {
    const profile = main.getByRole("article", { name, exact: true });
    await expect(profile.getByText(role, { exact: true })).toBeVisible();
    await expect(profile.locator(".biography")).not.toBeEmpty();
    await expect(
      profile.getByRole("img", { name: `Portrait of ${name}` }),
    ).toBeVisible();
    await expect(
      profile.getByRole("img", { name: new RegExp(`^${name} `) }),
    ).toBeVisible();
    await expect(profile.locator("dt")).toHaveText([
      "Favorite food",
      "Hidden talent",
      "Hobbies",
      "How would you survive Zombie Apocalypse:",
    ]);
  }
  await expect(
    main.getByRole("img", { name: /team.*outside the practice/ }),
  ).toHaveCount(2);
  await expect(main.getByRole("img")).toHaveCount(16);
});

test("About Us reflows and preserves the public appointment boundary and keyboard path", async ({
  page,
  baseURL,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("requestfailed", (request) => {
    // Resizing can cancel a responsive image while Chromium selects a new URL.
    const failure = request.failure()?.errorText;
    if (request.resourceType() === "image" && failure === "net::ERR_ABORTED")
      return;
    errors.push(`${failure} ${request.url()}`);
  });
  page.on("response", (response) => {
    if (response.status() >= 400)
      errors.push(`${response.status()} ${response.url()}`);
  });
  page.on("request", (request) => {
    if (
      new URL(request.url()).origin !== new URL(baseURL!).origin &&
      !isClinicMapRequest(request)
    )
      errors.push(request.url());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 393, height: 900 });
  await page.goto("/about-us/");
  const main = page.getByRole("main");
  const section = main.getByRole("region", { name: appointmentHeading });
  const photo = section.getByRole("img");
  const preview = section.getByRole("group", {
    name: "Appointment form preview",
  });
  await expect(preview.getByRole("button", { name: "Submit" })).toBeDisabled();
  await expect(main.locator("form, input, textarea")).toHaveCount(0);
  await expect(section.getByText(/\$50 cancellation fee/)).toBeVisible();
  for (const width of [320, 393, 768, 1024, 1152, 1440, 1728]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    const imageBox = (await photo.boundingBox())!;
    const previewBox = (await preview.boundingBox())!;
    if (width < 960) {
      expect(imageBox.y + imageBox.height).toBeLessThan(previewBox.y);
    } else {
      expect(imageBox.x).toBeGreaterThan(previewBox.x + previewBox.width);
    }
    await page.evaluate(() => {
      document.documentElement.style.fontSize = "200%";
    });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page.evaluate(() => {
      document.documentElement.style.fontSize = "";
    });
  }
  await expect(section.getByRole("heading")).toHaveCSS(
    "animation-name",
    "none",
  );
  await page.reload();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(main).toBeFocused();
  await page.keyboard.press("Tab");
  const contact = preview.getByRole("link", {
    name: "Contact us to request an appointment",
  });
  await expect(contact).toBeFocused();
  await expect(contact).toHaveCSS("outline-style", "solid");
  for (const img of await main.getByRole("img").all()) {
    await img.scrollIntoViewIfNeeded();
    await img.evaluate((element: HTMLImageElement) => element.decode());
  }
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/contact-us/");
  expect(errors).toEqual([]);
});
