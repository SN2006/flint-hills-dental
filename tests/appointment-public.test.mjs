import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { test } from "node:test";

test("the public artifact has no appointment intake, endpoint or client submission code", async () => {
  const files = await readdir("dist", { recursive: true, withFileTypes: true });
  assert.equal(
    files.filter((file) => file.isFile() && file.name.endsWith(".html")).length,
    6,
  );
  for (const file of files) {
    if (!file.isFile()) continue;
    assert.doesNotMatch(
      file.name,
      /appointment-requests|footer-map|^\.env|\.pdf$|\.pem$|\.key$/i,
    );
    if (!/\.(html|js|css)$/.test(file.name)) continue;
    const contents = await readFile(join(file.parentPath, file.name), "utf8");
    assert.ok(
      !/<(?:form|input|textarea)\b|data-appointment-form|\/api\/appointment-requests|APPOINTMENT_MOCK_RECIPIENT|synthetic-recipient@example\.test/i.test(
        contents,
      ),
    );
  }
  for (const route of [
    "index.html",
    "about-us/index.html",
    "services/index.html",
  ]) {
    const page = await readFile(join("dist", route), "utf8");
    assert.ok(page.includes("Online appointment requests are unavailable."));
    assert.ok(page.includes("Contact us to request an appointment"));
  }
  const contact = await readFile(join("dist", "contact-us/index.html"), "utf8");
  assert.ok(contact.includes("Online appointment requests are unavailable."));
  assert.match(
    contact,
    /href="tel:\+17853213455"[^>]*>Call \(785\) 321-3455 to request an appointment/,
  );
  assert.ok(!contact.includes("Contact us to request an appointment"));
});
