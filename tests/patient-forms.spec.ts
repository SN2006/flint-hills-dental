import { expect, test } from "@playwright/test";

const availableDocuments = [
  {
    name: "New Patient Information Form (PDF, opens in a new tab)",
    href: "https://static1.squarespace.com/static/63ac95d0d805315f7b929d85/t/640b93aee3b3837c09e7d664/1678480303148/New_Patient_Information_Form.pdf",
    newTab: true,
  },
  {
    name: "Medical History Form (PDF)",
    href: "https://static1.squarespace.com/static/63ac95d0d805315f7b929d85/t/640b93c05bbc085386534b3c/1678480321039/Medical_History_Form.pdf",
    newTab: false,
  },
  {
    name: "Records Release Form (PDF)",
    href: "https://static1.squarespace.com/static/63ac95d0d805315f7b929d85/t/640b93daf436401f3dcd9e9a/1678480347541/Records_Release.pdf",
    newTab: false,
  },
];

test("patient documents show three destination links and two unavailable controls", async ({
  page,
}) => {
  await page.goto("/patient-forms/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /Please Fill Out These Forms/,
  );
  const documents = page.getByRole("list", { name: "Patient documents" });
  await expect(documents.getByRole("listitem")).toHaveCount(5);
  for (const { name, href } of availableDocuments) {
    await expect(documents.getByRole("link", { name })).toHaveAttribute(
      "href",
      href,
    );
  }
  for (const title of ["HIPPA Notice of Privacy Practices", "Apollonia Plan"]) {
    await expect(
      page.getByRole("button", { name: `${title} Unavailable` }),
    ).toBeDisabled();
  }
  await expect(
    page.getByAltText("Patient forms arranged on a desk"),
  ).toBeVisible();
  await expect(page.locator("main form")).toHaveCount(0);
});

for (const { name, href, newTab } of availableDocuments) {
  test(`${name} navigates to the evidenced destination`, async ({
    context,
    page,
  }) => {
    await context.route(href, async (route) => {
      expect(route.request().headers().referer).toBeUndefined();
      await route.fulfill({
        contentType: "text/plain",
        body: "Document target",
      });
    });
    await page.goto("/patient-forms/");
    const link = page.getByRole("link", { name });
    if (newTab) {
      await expect(link).toHaveAttribute("rel", /\bnoopener\b/);
      const [popup] = await Promise.all([
        page.waitForEvent("popup"),
        link.click(),
      ]);
      await expect(popup).toHaveURL(href);
      expect(await popup.evaluate(() => window.opener)).toBeNull();
    } else {
      await link.click();
      await expect(page).toHaveURL(href);
    }
  });
}

test("patient forms remain usable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 393, height: 852 },
  });
  const page = await context.newPage();
  await page.goto("/patient-forms/");
  await expect(
    page.getByRole("list", { name: "Patient documents" }).getByRole("link"),
  ).toHaveCount(3);
  await expect(
    page.getByRole("button", { name: /Apollonia Plan/ }),
  ).toBeDisabled();
  await context.close();
});

test("patient forms reflow across responsive widths and at 200% text size", async ({
  page,
}) => {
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
    await page.addStyleTag({ content: "html { font-size: 200% }" });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
  }
  expect(errors).toEqual([]);
});
