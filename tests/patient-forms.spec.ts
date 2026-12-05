import { expect, test } from "@playwright/test";

test("patient documents remain visibly unavailable", async ({ page }) => {
  await page.goto("/patient-forms/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /Please Fill Out These Forms/,
  );
  for (const title of [
    "New Patient Information Form",
    "Medical History Form",
    "Records Release Form",
    "HIPPA Notice of Privacy Practices",
    "Apollonia Plan",
  ]) {
    await expect(
      page.getByRole("button", { name: `${title} Unavailable` }),
    ).toBeDisabled();
  }
  await expect(
    page.getByAltText("Patient forms arranged on a desk"),
  ).toBeVisible();
  await expect(page.locator("main form")).toHaveCount(0);
});

test("patient forms remain usable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 393, height: 852 },
  });
  const page = await context.newPage();
  await page.goto("/patient-forms/");
  await expect(
    page.getByText("Documents are currently unavailable."),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: /Apollonia Plan/ }),
  ).toBeDisabled();
  await context.close();
});

test("patient forms responsive captures", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const width of [320, 393, 768, 1024, 1440, 1728, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/patient-forms/");
    await page.evaluate(() => document.fonts.ready);
    await page
      .locator("main img")
      .evaluateAll((images) =>
        Promise.all(
          images.map((image) => (image as HTMLImageElement).decode()),
        ),
      );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    await page.screenshot({
      path: `output/playwright/phase-6.3/patient-forms-${width}.png`,
      fullPage: true,
    });
    await page.addStyleTag({ content: "html { font-size: 200% }" });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
  }
  expect(errors).toEqual([]);
});
