import type { Page } from "@playwright/test";
import { expect, isClinicMapRequest, test } from "../map-fixture";

const endpoint = "**/api/appointment-requests";
const values = {
  "Your Name": "Synthetic Browser",
  "Phone number": "+44 20 7946 0958",
  Email: "appointment-browser@example.test",
  Message: "Synthetic request from the browser suite.",
};

function textbox(page: Page, name: string) {
  return page.getByRole("textbox", { name, exact: true });
}

async function fillSynthetic(page: Page) {
  for (const [label, value] of Object.entries(values)) {
    await textbox(page, label).fill(value);
  }
}

for (const path of ["/", "/contact-us/"]) {
  test(`the mock on ${path} validates each required field and exposes keyboard feedback`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 393, height: 900 });
    await page.goto(path);
    const form = page.locator("form[data-appointment-form]");
    const submit = form.getByRole("button", { name: "Submit" });
    const request = page.getByRole("group", {
      name: "Mock appointment request",
    });
    const feedback = request.getByRole("status");
    let submissions = 0;
    page.on("request", (outgoing) => {
      if (outgoing.url().endsWith("/api/appointment-requests")) submissions++;
    });
    await expect(request).toContainText("Use synthetic data only");
    await expect(
      form.locator("input[required], textarea[required]"),
    ).toHaveCount(4);
    await submit.focus();
    await page.keyboard.press("Enter");
    await expect(textbox(page, "Your Name")).toBeFocused();
    await expect(textbox(page, "Your Name")).toHaveAccessibleDescription(
      "This field is required.",
    );
    await expect(
      request.getByText("This field is required.", { exact: true }),
    ).toHaveCount(4);
    await fillSynthetic(page);
    await textbox(page, "Your Name").fill("   ");
    await textbox(page, "Phone number").fill("not a phone");
    await textbox(page, "Email").fill("invalid");
    await submit.click();
    await expect(textbox(page, "Your Name")).toBeFocused();
    await expect(textbox(page, "Phone number")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    await expect(textbox(page, "Email")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    await expect(feedback).toHaveText("Check the marked fields and try again.");
    expect(submissions).toBe(0);
  });

  test(`pending on ${path} prevents duplicates, failure keeps input, and retry clears on acceptance`, async ({
    page,
    baseURL,
  }) => {
    await page.setViewportSize({ width: 1728, height: 900 });
    await page.goto(path);
    await fillSynthetic(page);
    const form = page.locator("form[data-appointment-form]");
    const button = form.getByRole("button");
    const feedback = page
      .getByRole("group", { name: "Mock appointment request" })
      .getByRole("status");
    let calls = 0;
    let releaseFailure = () => {};
    const failureGate = new Promise<void>((resolve) => {
      releaseFailure = resolve;
    });
    const foreignRequests: string[] = [];
    page.on("request", (request) => {
      if (
        new URL(request.url()).origin !== new URL(baseURL!).origin &&
        !isClinicMapRequest(request)
      )
        foreignRequests.push(request.url());
    });
    await page.route(endpoint, async (route) => {
      calls++;
      expect(new URL(route.request().url()).search).toBe("");
      expect(route.request().method()).toBe("POST");
      if (calls === 1) {
        await failureGate;
        await route.fulfill({
          status: 503,
          json: { code: "temporarily_unavailable" },
        });
      } else {
        await route.continue();
      }
    });

    await textbox(page, "Your Name").focus();
    await page.keyboard.press("Enter");
    await expect(form).toHaveAttribute("aria-busy", "true");
    await expect(feedback).toHaveAttribute("data-status", "pending");
    await expect(button).toHaveCSS("border-top-style", "dashed");
    await expect(feedback).toContainText(
      "Submitting the mock appointment request.",
    );
    await expect(button).toBeDisabled();
    await page.keyboard.press("Enter");
    await button.evaluate((element: HTMLButtonElement) => {
      element.click();
      element.form?.requestSubmit();
    });
    releaseFailure();
    await expect(feedback).toHaveAttribute("data-status", "error");
    await expect(feedback).toContainText("Your entries are still here.");
    await expect(feedback).toBeFocused();
    for (const [label, value] of Object.entries(values)) {
      await expect(textbox(page, label)).toHaveValue(value);
    }
    expect(calls).toBe(1);
    await button.click();
    await expect(feedback).toHaveAttribute("data-status", "success");
    await expect(feedback).toHaveText(
      "Mock request accepted. No email was sent.",
    );
    await expect(feedback).toBeFocused();
    for (const label of Object.keys(values))
      await expect(textbox(page, label)).toHaveValue("");
    expect(calls).toBe(2);
    expect(foreignRequests).toEqual([]);
    await expect(page).toHaveURL(path);
    expect(
      await page.evaluate(() => [localStorage.length, sessionStorage.length]),
    ).toEqual([0, 0]);
  });
}

test("server field errors focus and describe the rejected field", async ({
  page,
}) => {
  await page.goto("/");
  await fillSynthetic(page);
  await page.route(endpoint, (route) =>
    route.fulfill({
      status: 422,
      json: { code: "validation_failed", fields: { email: "invalid_format" } },
    }),
  );
  await page.locator("form").getByRole("button", { name: "Submit" }).click();
  const email = textbox(page, "Email");
  await expect(email).toBeFocused();
  await expect(email).toHaveAccessibleDescription(
    "Check the format of this field.",
  );
  await expect(email).toHaveValue(values.Email);
});

for (const { route, prefix, label } of [
  { route: "/about-us/", prefix: "about-appointment", label: "About Us" },
  { route: "/services/", prefix: "services-appointment", label: "Services" },
  { route: "/contact-us/", prefix: "contact-appointment", label: "Contact Us" },
]) {
  for (const width of [393, 1728]) {
    test(`${label} accepts a synthetic appointment at ${width}px`, async ({
      page,
      baseURL,
    }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("request", (request) => {
        if (
          new URL(request.url()).origin !== new URL(baseURL!).origin &&
          !isClinicMapRequest(request)
        )
          errors.push(request.url());
      });
      await page.setViewportSize({ width, height: 900 });
      const mapRequest = page.waitForRequest(isClinicMapRequest);
      await page.goto(route);
      const appointment = page.getByRole("region", {
        name: "Schedule an Appointment or Request a Free Consultation",
      });
      const form = appointment.locator("form[data-appointment-form]");
      await expect(
        form.locator("input[required], textarea[required]"),
      ).toHaveCount(4);
      await expect(
        form.getByRole("textbox", { name: "Your Name" }),
      ).toHaveAttribute("id", `${prefix}-name`);
      await fillSynthetic(page);

      // Check the map request on the same page as the active appointment form.
      const map = page.getByTitle(
        "Google Maps location for Flint Hills Dental PA",
      );
      await map.scrollIntoViewIfNeeded();
      const outgoing = await mapRequest;
      expect(outgoing.postData()).toBeNull();
      expect(await outgoing.headerValue("referer")).toBeNull();
      for (const value of Object.values(values)) {
        expect(decodeURIComponent(outgoing.url())).not.toContain(value);
      }

      await form.getByRole("textbox", { name: "Message" }).focus();
      await page.keyboard.press("Tab");
      const submit = form.getByRole("button", { name: "Submit" });
      await expect(submit).toBeFocused();
      const accepted = page.waitForResponse(
        (response) =>
          new URL(response.url()).pathname === "/api/appointment-requests" &&
          response.request().method() === "POST",
      );
      await page.keyboard.press("Enter");
      expect((await accepted).status()).toBe(200);
      const feedback = appointment.getByRole("status");
      await expect(feedback).toHaveText(
        "Mock request accepted. No email was sent.",
      );
      await expect(feedback).toBeFocused();
      for (const label of Object.keys(values))
        await expect(textbox(page, label)).toHaveValue("");
      await expect(page).toHaveURL(route);
      expect(errors).toEqual([]);
    });
  }
}

test.describe("JavaScript unavailable", () => {
  test.use({ javaScriptEnabled: false });

  test("Contact Us keeps the mock disabled and the clinic phone callable", async ({
    page,
  }) => {
    await page.goto("/contact-us/");
    const appointment = page.getByRole("group", {
      name: "Mock appointment request",
    });
    for (const label of Object.keys(values))
      await expect(textbox(page, label)).toBeDisabled();
    await expect(
      appointment.getByRole("button", { name: "Submit" }),
    ).toBeDisabled();
    await expect(
      appointment.getByText(/Call the clinic using the phone link below/),
    ).toBeVisible();
    await expect(appointment.getByRole("link")).toHaveAttribute(
      "href",
      "tel:+17853213455",
    );
  });

  test("fields and Submit stay disabled, with a working contact alternative", async ({
    page,
  }) => {
    await page.goto("/");
    const form = page.locator("form[data-appointment-form]");
    await expect(form).toHaveAttribute("method", "post");
    for (const label of Object.keys(values))
      await expect(textbox(page, label)).toBeDisabled();
    await expect(form.getByRole("button", { name: "Submit" })).toBeDisabled();
    await expect(
      page.getByText(/JavaScript is required for the mock form/),
    ).toBeVisible();
    await page
      .getByRole("link", { name: "Contact us to request an appointment" })
      .click();
    await expect(page).toHaveURL("/contact-us/");
  });
});
