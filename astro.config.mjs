import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  trailingSlash: "always",
  vite: { define: { __APPOINTMENT_MOCK__: "false" } },
});
