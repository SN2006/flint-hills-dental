const portText = process.env.PORT ?? "4322";
const port = Number(portText);
if (
  !/^\d+$/.test(portText) ||
  !Number.isInteger(port) ||
  port < 1 ||
  port > 65535
) {
  throw new Error("Set PORT to a valid loopback port.");
}

process.env.HOST = "127.0.0.1";
process.env.PORT = String(port);
process.env.APPOINTMENT_MOCK_ORIGIN = `http://127.0.0.1:${port}`;
process.env.ASTRO_NODE_AUTOSTART = "disabled";

const { startServer } = await import("../dist-mock/server/entry.mjs");
const { server, done } = startServer();

// Apply preview headers even when Astro rejects a request before the route.
server.server.prependListener("request", (_request, response) => {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-Robots-Tag", "noindex, nofollow");
});

await done;
