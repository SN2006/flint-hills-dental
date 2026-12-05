import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readdir, readFile } from "node:fs/promises";
import { createServer } from "node:net";
import { join } from "node:path";
import { test } from "node:test";
import { handleMockAppointment } from "../src/server/appointment/handler.ts";
import { acceptMockAppointment } from "../src/server/appointment/mock-sender.ts";

const origin = "http://127.0.0.1:4322";
const path = "/api/appointment-requests";
const recipient = "synthetic-recipient@example.test";
const sample = {
  name: "Synthetic Example",
  phone: "+44 (0)20 7946 0958 ext. 4",
  email: "appointment@example.test",
  message: "Synthetic appointment test only.",
};

const options = { origin, recipient, sender: acceptMockAppointment };

function request(
  body,
  { method = "POST", headers = {}, url = origin + path } = {},
) {
  return new Request(url, {
    method,
    headers: { Origin: origin, "Content-Type": "application/json", ...headers },
    body,
    duplex: "half",
  });
}

async function assertResponse(response, status, code) {
  assert.equal(response.status, status);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(response.headers.has("access-control-allow-origin"), false);
  const body = await response.text();
  for (const value of [...Object.values(sample), recipient]) {
    assert.ok(!body.includes(value));
  }
  if (!body && !code) return;
  const result = JSON.parse(body);
  if (code) assert.equal(result.code, code);
  return result;
}

test("the handler trims and validates before one sender call", async () => {
  const padded = Object.fromEntries(
    Object.entries(sample).map(([field, value]) => [field, ` ${value} \t`]),
  );
  let calls = 0;
  const response = await handleMockAppointment(
    request(JSON.stringify(padded)),
    {
      ...options,
      sender: async (payload, to) => {
        calls++;
        assert.equal(to, recipient);
        assert.deepEqual(payload, sample);
      },
    },
  );
  assert.deepEqual(await assertResponse(response, 200), {
    status: "accepted",
    mode: "mock",
  });
  assert.equal(calls, 1);
});

test("the handler rejects invalid requests without reaching the sender", async () => {
  const cases = [
    [request(undefined, { method: "PUT" }), 405, "method_not_allowed"],
    [
      request("{}", { headers: { "Content-Type": "text/plain" } }),
      415,
      "unsupported_media_type",
    ],
    [
      request("{}", { headers: { "Content-Encoding": "gzip" } }),
      415,
      "unsupported_media_type",
    ],
    [
      request("{}", { headers: { Origin: "https://example.test" } }),
      403,
      "origin_not_allowed",
    ],
    [
      request("{}", { url: "http://example.test" + path }),
      403,
      "origin_not_allowed",
    ],
    [
      new Request(origin + path, { method: "POST", body: "{}" }),
      403,
      "origin_not_allowed",
    ],
    [request("{ broken"), 400, "invalid_json"],
    [request(Uint8Array.of(255)), 400, "invalid_json"],
    [
      request("{}", { headers: { "Content-Length": "16385" } }),
      413,
      "payload_too_large",
    ],
    [
      request(JSON.stringify({ ...sample, unexpected: true })),
      422,
      "validation_failed",
    ],
    [request(JSON.stringify(null)), 422, "validation_failed"],
    [
      request(JSON.stringify({ ...sample, phone: 12345 })),
      422,
      "validation_failed",
      { phone: "invalid_type" },
    ],
    [
      request(
        JSON.stringify({ ...sample, phone: "not a phone", email: "bad email" }),
      ),
      422,
      "validation_failed",
      { phone: "invalid_format", email: "invalid_format" },
    ],
    [
      request(
        JSON.stringify({
          ...sample,
          name: " ",
          email: " ",
          phone: " ",
          message: "\t",
        }),
      ),
      422,
      "validation_failed",
      {
        name: "required",
        phone: "required",
        email: "required",
        message: "required",
      },
    ],
    [
      request(
        JSON.stringify({
          name: "x".repeat(121),
          phone: "1".repeat(41),
          email: "x".repeat(250) + "@example.test",
          message: "x".repeat(2001),
        }),
      ),
      422,
      "validation_failed",
      {
        name: "too_long",
        phone: "too_long",
        email: "too_long",
        message: "too_long",
      },
    ],
    ...Object.keys(sample).map((field) => {
      const partial = { ...sample };
      delete partial[field];
      return [
        request(JSON.stringify(partial)),
        422,
        "validation_failed",
        { [field]: "required" },
      ];
    }),
  ];
  let calls = 0;
  for (const [incoming, status, code, fields] of cases) {
    const response = await handleMockAppointment(incoming, {
      ...options,
      sender: async () => {
        calls++;
      },
    });
    const result = await assertResponse(response, status, code);
    if (fields) assert.deepEqual(result.fields, fields);
    if (status === 405) assert.equal(response.headers.get("allow"), "POST");
  }
  assert.equal(calls, 0);
});

test("missing recipient and sender failure return generic 503 responses", async () => {
  const valid = () => request(JSON.stringify(sample));
  for (const invalidRecipient of [undefined, "", "invalid"]) {
    let called = false;
    await assertResponse(
      await handleMockAppointment(valid(), {
        ...options,
        recipient: invalidRecipient,
        sender: async () => {
          called = true;
        },
      }),
      503,
      "temporarily_unavailable",
    );
    assert.equal(called, false);
  }
  await assertResponse(
    await handleMockAppointment(valid(), {
      ...options,
      sender: async () => {
        throw new Error(sample.message);
      },
    }),
    503,
    "temporarily_unavailable",
  );
});

test("the mock sender performs no fetch or persistence work", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unexpected outbound request");
  });
  await acceptMockAppointment(sample, recipient);
  assert.equal(fetch.mock.callCount(), 0);
});

test("a stalled request body expires without reaching the sender", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  let called = false;
  const pending = handleMockAppointment(request(new ReadableStream()), {
    ...options,
    sender: async () => {
      called = true;
    },
  });
  t.mock.timers.tick(10_000);
  await assertResponse(await pending, 503, "temporarily_unavailable");
  assert.equal(called, false);
});

async function withMockServer(configured, run) {
  const reservation = createServer();
  reservation.listen(0, "127.0.0.1");
  await once(reservation, "listening");
  const port = reservation.address().port;
  await new Promise((resolve) => reservation.close(resolve));

  const env = {
    ...process.env,
    HOST: "0.0.0.0",
    PORT: String(port),
    ASTRO_TELEMETRY_DISABLED: "1",
    APPOINTMENT_MOCK_RECIPIENT: configured ? recipient : undefined,
  };
  const server = spawn(
    process.execPath,
    ["scripts/start-appointment-mock.mjs"],
    { env, stdio: ["ignore", "pipe", "pipe"], windowsHide: true },
  );
  let logs = "";
  server.stdout.on("data", (chunk) => {
    logs += chunk;
  });
  server.stderr.on("data", (chunk) => {
    logs += chunk;
  });
  const stopped = once(server, "close");
  const base = `http://127.0.0.1:${port}`;
  try {
    for (let attempt = 0; attempt < 75; attempt++) {
      assert.equal(server.exitCode, null, "Mock preview exited during startup");
      if ((await fetch(base).catch(() => undefined))?.ok) break;
      if (attempt === 74) assert.fail("Mock preview did not start");
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    await run(base);
  } finally {
    if (server.exitCode === null) server.kill();
    await stopped;
    for (const value of [...Object.values(sample), recipient])
      assert.ok(!logs.includes(value));
  }
}

test("built Node route enforces HTTP status, origin and streamed body limits", async () => {
  await withMockServer(true, async (base) => {
    const post = (body, options = {}) =>
      fetch(base + path, {
        method: "POST",
        body,
        duplex: "half",
        headers: { Origin: base, "Content-Type": "application/json" },
        ...options,
      });
    await assertResponse(await fetch(base + path), 405, "method_not_allowed");
    await assertResponse(await fetch(base + path, { method: "HEAD" }), 405);
    await assertResponse(
      await fetch(base + path, { method: "OPTIONS" }),
      405,
      "method_not_allowed",
    );
    await assertResponse(
      await post("{}", {
        headers: {
          Origin: "https://example.test",
          "Content-Type": "application/json",
        },
      }),
      403,
      "origin_not_allowed",
    );
    await assertResponse(
      await post("{}", {
        headers: { Origin: base, "Content-Type": "text/plain" },
      }),
      415,
      "unsupported_media_type",
    );
    await assertResponse(await post("{"), 400, "invalid_json");
    await assertResponse(await post("{}"), 422, "validation_failed");
    await assertResponse(
      await post("x".repeat(16_385)),
      413,
      "payload_too_large",
    );
    const oversized = ReadableStream.from([
      Buffer.alloc(10_000, 32),
      Buffer.alloc(6_385, 32),
    ]);
    await assertResponse(await post(oversized), 413, "payload_too_large");
    const serialized = JSON.stringify(sample);
    const atLimit = ReadableStream.from([
      " ".repeat(16_384 - Buffer.byteLength(serialized)),
      serialized,
    ]);
    assert.deepEqual(await assertResponse(await post(atLimit), 200), {
      status: "accepted",
      mode: "mock",
    });
  });
});

test("built Node route fails safely if recipient configuration is absent", async () => {
  await withMockServer(false, async (base) => {
    const response = await fetch(base + path, {
      method: "POST",
      headers: { Origin: base, "Content-Type": "application/json" },
      body: JSON.stringify(sample),
    });
    await assertResponse(response, 503, "temporarily_unavailable");
  });
});

test("mock client artifacts contain the form without server configuration or submitted values", async () => {
  const files = await readdir("dist-mock/client", {
    recursive: true,
    withFileTypes: true,
  });
  const home = await readFile("dist-mock/client/index.html", "utf8");
  assert.ok(home.includes("data-appointment-form"));
  for (const file of files) {
    if (!file.isFile() || !/\.(html|js|css)$/.test(file.name)) continue;
    const content = await readFile(join(file.parentPath, file.name), "utf8");
    for (const value of [
      ...Object.values(sample),
      recipient,
      "APPOINTMENT_MOCK_RECIPIENT",
      "APPOINTMENT_MOCK_ORIGIN",
      "slavanedelev@gmail.com",
    ]) {
      assert.ok(
        !content.includes(value),
        "Private value or runtime setting in client output",
      );
    }
  }
});
