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
  const home = await readFile("dist/index.html", "utf8");
  assert.ok(home.includes("Online appointment requests are unavailable."));
  assert.ok(home.includes("Contact us to request an appointment"));
});
