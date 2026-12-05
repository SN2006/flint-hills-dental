import node from "@astrojs/node";
import { defineConfig } from "astro/config";
import publicConfig from "./astro.config.mjs";

export default defineConfig({
  ...publicConfig,
  outDir: "./dist-mock",
  trailingSlash: "ignore",
  server: { host: "127.0.0.1", port: 4322 },
  security: { allowedDomains: [{ protocol: "http", hostname: "127.0.0.1" }] },
  session: false,
  session: false,
  adapter: node({ mode: "standalone" }),
  vite: { define: { __APPOINTMENT_MOCK__: "true" } },
  integrations: [
    {
      name: "appointment-mock",
      hooks: {
        "astro:config:setup": ({ injectRoute, injectScript }) => {
          injectRoute({
            pattern: "/api/appointment-requests",
            entrypoint: new URL(
              "./src/server/appointment/route.ts",
              import.meta.url,
            ),
            prerender: false,
          });
          injectScript("page", 'import "/src/scripts/appointment-client.ts";');
        },
      },
    },
  ],
});
