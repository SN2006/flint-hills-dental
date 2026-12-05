import { expect, test } from "@playwright/test";

test("review links have evidenced destinations and follow keyboard order", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1728, height: 900 });
  await page.goto("/");
  const reviews = page.getByRole("region", { name: "Leave a review" });
  const google = reviews.getByRole("link", { name: "Google review" });
  const facebook = reviews.getByRole("link", {
    name: "Facebook review",
    exact: true,
  });
  const more = reviews.getByRole("link", {
    name: "See more on Facebook reviews",
  });
  await expect(reviews.getByRole("figure")).toHaveCount(1);
  await expect(
    reviews.getByRole("img", { name: "5 out of 5 stars" }),
  ).toBeVisible();
  await expect(google).toHaveAttribute(
    "href",
    "https://www.google.com/search?hl=ru-US&gl=us&q=Flint+Hills+Dental+P.A.,+104+Desmet+Ln,+St+Marys,+KS+66536&ludocid=13968504319282429039&lsig=AB86z5XJ0C9MPcOfHOymiSuyqa9N#lrd=0x87be5f53ad4f0181:0xc1da18ab8a56bc6f,3",
  );
  await expect(facebook).toHaveAttribute(
    "href",
    "https://www.facebook.com/people/Flint-Hills-Dental-PA-Saint-Marys-Kansas/61576453133585/?sk=reviews",
  );
  await expect(more).toHaveAttribute(
    "href",
    (await facebook.getAttribute("href"))!,
  );
  await expect(google).toHaveCSS("transition-duration", "0.2s");
  await google.focus();
  await expect(google).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Tab");
  await expect(facebook).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(more).toBeFocused();
  await page.keyboard.press("Tab");
  const offer = page.getByRole("region", {
    name: "New Senior Discount at Flint Hills Dental PA!",
  });
  const call = offer.getByRole("link", { name: "Call for other details." });
  await expect(call).toBeFocused();
  await expect(call).toHaveAttribute("href", "tel:+17853213455");

  const destination = (await more.getAttribute("href"))!;
  await page.route(destination, (route) =>
    route.fulfill({ status: 200, body: "Review destination" }),
  );
  await more.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(destination);
});

test("Home entry motion leaves the heading visible and respects reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const heading = page.getByRole("heading", { name: "Leave a review" });
  const introduction = page.locator(".reviews .invitation");
  await expect(heading).toBeVisible();
  await expect(introduction).toHaveCSS("animation-name", "none");
  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toBeInViewport();
  await expect(introduction).toHaveAttribute("data-reveal-visible", "");
  await expect(introduction).toHaveCSS("animation-name", "content-enter");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(introduction).toHaveCSS("animation-name", "none");
  await expect(page.getByRole("link", { name: "Google review" })).toHaveCSS(
    "transition-duration",
    "0s",
  );
});

test.describe("Reviews and offer without JavaScript", () => {
  test.use({
    javaScriptEnabled: false,
    reducedMotion: "reduce",
    viewport: { width: 393, height: 793 },
  });

  test("testimonial, rating and offer remain readable and linked", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByText("Ronda P.")).toBeVisible();
    await expect(
      page.getByRole("img", { name: "5 out of 5 stars" }),
    ).toBeVisible();
    const offer = page.getByRole("region", {
      name: "New Senior Discount at Flint Hills Dental PA!",
    });
    await expect(offer.getByText("20% OFF")).toBeVisible();
    await expect(offer.getByText("+ Free X-rays")).toBeVisible();
    await expect(offer.getByRole("link")).toHaveAttribute(
      "href",
      "tel:+17853213455",
    );
  });
});
