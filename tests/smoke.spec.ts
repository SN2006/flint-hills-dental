import { expect, isClinicMapRequest, test } from "./map-fixture";

const routes = [
  { path: "/", title: "Home", heading: "Welcome to Flint Hills Dental PA" },
  { path: "/about-us/", heading: "About Us", desktopLabel: "About" },
  { path: "/services/", title: "Services", heading: "Our Services" },
  {
    path: "/patient-forms/",
    title: "Patient Forms",
    heading: "Please Fill Out These Forms",
  },
  {
    path: "/contact-us/",
    title: "Contact Us",
    heading: "Schedule an Appointment or Request a Free Consultation",
  },
];

test("public routes and navigation work in production preview", async ({
  baseURL,
  page,
}) => {
  const errors: Error[] = [];
  page.on("pageerror", (error) => errors.push(error));

  for (const { path, heading, title } of routes) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    expect(response?.url()).toBe(new URL(path, baseURL).href);
    expect(response?.request().redirectedFrom()).toBeNull();
    await expect(
      page.getByRole("main").getByRole("heading", { level: 1 }),
    ).toHaveText(heading);
    await expect(page).toHaveTitle(`${title ?? heading} | Flint Hills Dental`);
  }

  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();

  const navigation = page.getByRole("navigation", { name: "Primary" });
  for (const { path, heading, title, desktopLabel } of routes) {
    const link = navigation.getByRole("link", {
      name: desktopLabel ?? title ?? heading,
      exact: true,
    });
    await expect(link).toHaveAttribute("href", path);
    await link.click();
    await expect(page).toHaveURL(path);
    await expect(link).toHaveAttribute("aria-current", "page");
  }

  expect(errors).toEqual([]);
});

test("unknown routes return the custom 404 with a working recovery link", async ({
  baseURL,
  page,
}) => {
  const errors: Error[] = [];
  page.on("pageerror", (error) => errors.push(error));

  const missingPath = "/missing-page/";
  const response = await page.goto(missingPath);
  expect(response?.status()).toBe(404);
  expect(response?.url()).toBe(new URL(missingPath, baseURL).href);
  expect(response?.request().redirectedFrom()).toBeNull();
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1 })).toHaveText(
    "Page not found",
  );
  const recoveryLink = main.getByRole("link", { name: "Return to Home" });
  await expect(recoveryLink).toHaveAttribute("href", "/");
  await recoveryLink.click();
  await expect(page).toHaveURL("/");
  expect(errors).toEqual([]);
});

test("public links resolve to site targets, safe external destinations or clinic numbers", async ({
  baseURL,
  page,
}) => {
  const origin = new URL(baseURL!).origin;
  const externalRequests: string[] = [];
  await page.route(
    (url) => url.origin !== origin,
    async (route) => {
      if (isClinicMapRequest(route.request())) {
        await route.fallback();
        return;
      }
      externalRequests.push(route.request().url());
      await route.abort();
    },
  );
  const pages = [];
  for (const { path } of routes) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
    pages.push([
      path,
      await page.evaluate(() => ({
        ids: Array.from(document.querySelectorAll("[id]"), (el) => el.id),
        links: Array.from(document.links, (link) => ({
          href: link.href,
          rel: link.rel,
          target: link.target,
        })),
      })),
    ] as const);
  }
  const destinations = new Map(pages);
  for (const [source, { links }] of pages) {
    for (const { href, rel, target } of links) {
      const url = new URL(href);
      if (url.origin === origin) {
        const destination = destinations.get(url.pathname);
        expect(destination, `${source} → ${href}`).toBeDefined();
        if (url.hash) {
          expect(destination?.ids, `${source} → ${href}`).toContain(
            decodeURIComponent(url.hash.slice(1)),
          );
        }
      } else if (url.protocol === "tel:") {
        expect(href).toMatch(/^tel:\+178532134(?:55|66)$/);
      } else {
        expect(url.protocol, href).toBe("https:");
        expect(url.username + url.password, href).toBe("");
        expect(rel.split(/\s+/), href).toContain("noreferrer");
        if (target === "_blank")
          expect(rel.split(/\s+/), href).toContain("noopener");
      }
    }
  }
  expect(externalRequests).toEqual([]);
});
