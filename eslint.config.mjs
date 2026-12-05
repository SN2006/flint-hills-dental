import { defineConfig, includeIgnoreFile } from "eslint/config";
import astro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";
import { fileURLToPath } from "node:url";

export default defineConfig(
  includeIgnoreFile(fileURLToPath(new URL(".gitignore", import.meta.url))),
  {
    files: ["**/*.ts"],
    extends: [tseslint.configs.recommended],
  },
  astro.configs.recommended,
);
