import { test as base, type Request } from "@playwright/test";
import { clinicMap } from "../src/data/clinic";

export { expect } from "@playwright/test";

export function isClinicMapRequest(request: Request) {
  return (
    request.url() === clinicMap.embedUrl &&
    request.method() === "GET" &&
    request.isNavigationRequest() &&
    request.frame().parentFrame() !== null
  );
}

export const test = base.extend<{ clinicMapStub: void }>({
  clinicMapStub: [
    async ({ context }, use) => {
      await context.route(clinicMap.embedUrl, async (route) => {
        if (!isClinicMapRequest(route.request())) {
          await route.fallback();
          return;
        }
        await route.fulfill({
          contentType: "text/html",
          body: "<!doctype html><title>Map stub</title><button>Map control stub</button>",
        });
      });
      await use();
    },
    { auto: true },
  ],
});
