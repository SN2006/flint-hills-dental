import { expect, test } from "@playwright/test";

const contact = "/contact-us/";
const destinations = [
  ["Home", "/"],
  ["About Us", "/about-us/"],
  ["Services", "/services/"],
  ["Patient Forms", "/patient-forms/"],
  ["Contact Us", contact],
] as const;

for (const width of [393, 1728]) {
  test(`Contact Us renders an accessible static preview at ${width}px`, async ({
    page,
    baseURL,
  }) => {
    const issues: string[] = [];
    const photographs: string[] = [];
    page.on("pageerror", (error) => issues.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") issues.push(message.text());
    });
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (url.origin !== new URL(baseURL!).origin) issues.push(url.href);
      if (/team-(appointment|storefront)\./.test(url.pathname))
        photographs.push(url.pathname);
    });
    page.on("response", (response) => {
      if (response.status() >= 400) issues.push(response.url());
    });
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(contact);
    const main = page.getByRole("main");
    const heading = main.getByRole("heading", { level: 1 });
    await expect(heading).toHaveText(
      "Schedule an Appointment or Request a Free Consultation",
    );
    await expect(main.getByRole("heading")).toHaveCount(1);
    const photo = main.getByRole("img", {
      name: /team posing together outside the practice/,
    });
    await photo.evaluate((image: HTMLImageElement) => image.decode());
    expect(photographs).toHaveLength(1);
    expect(photographs[0]).toContain(
      width === 393 ? "team-appointment." : "team-storefront.",
    );
    const preview = main.getByRole("group", {
      name: "Appointment form preview",
    });
    for (const label of ["Your Name", "Phone number", "Email", "Message"]) {
      await expect(preview.getByText(label)).toBeVisible();
    }
    await expect(main.locator("form, input, textarea")).toHaveCount(0);
    const submit = preview.getByRole("button", { name: "Submit" });
    await expect(submit).toBeDisabled();
    await expect(submit).toHaveCSS("transition-duration", "0s, 0s");
    const phone = preview.getByRole("link");
    await expect(phone).toHaveAttribute("href", "tel:+17853213455");
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Skip to content" }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(phone).toBeFocused();
    await expect(phone).toHaveCSS("outline-style", "solid");
    for (const size of ["100%", "200%"]) {
      await page
        .locator("html")
        .evaluate((root, value) => (root.style.fontSize = value), size);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      await expect(phone).toBeVisible();
    }
    expect(issues).toEqual([]);
  });
}

test("the mobile menu reaches every public page and Contact Us footer links work", async ({
  page,
}) => {
  await page.setViewportSize({ width: 393, height: 793 });
  await page.goto(contact);
  for (const [label, path] of destinations) {
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("dialog", { name: "Main menu" });
    const link = menu.getByRole("link", { name: label, exact: true });
    await link.click();
    await expect(page).toHaveURL(path);
    await expect(menu).toBeHidden();
  }
  const footer = page.getByRole("contentinfo");
  await footer.getByRole("link", { name: "Visit & Contact" }).click();
  await expect(page).toHaveURL(`${contact}#clinic-contact`);
  await expect(
    footer.getByRole("region", { name: "Contact us" }),
  ).toBeFocused();
  await footer.getByRole("link", { name: /home/i }).click();
  await expect(page).toHaveURL("/");
});

test("the desktop booking link jumps to the Contact Us appointment section", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1728, height: 900 });
  await page.goto(contact);
  await page.getByRole("link", { name: "Book an appointment" }).click();
  await expect(page).toHaveURL(`${contact}#contact-appointment`);
  await expect(page.locator("#contact-appointment")).toBeFocused();
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 393, height: 793 } });
  test("Contact Us displays the appointment preview and callable fallback", async ({
    page,
  }) => {
    await page.goto(contact);
    const preview = page.getByRole("group", {
      name: "Appointment form preview",
    });
    await expect(
      preview.getByRole("button", { name: "Submit" }),
    ).toBeDisabled();
    await expect(preview.getByRole("link")).toHaveAttribute(
      "href",
      "tel:+17853213455",
    );
    await expect(
      page
        .getByRole("contentinfo")
        .getByRole("link", { name: "(785) 321-3455" }),
    ).toBeVisible();
  });
});
