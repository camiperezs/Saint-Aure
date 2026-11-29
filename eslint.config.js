import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import astro from "eslint-plugin-astro";

export default defineConfig(
  { ignores: ["dist/", ".astro/"] },
  js.configs.recommended,
  tseslint.configs.strict,
  astro.configs.recommended,
  { rules: { "no-empty": ["error", { allowEmptyCatch: true }] } },
  {
    files: ["*.config.{js,mjs}"],
    languageOptions: {
      globals: {
        URL: "readonly",
      },
    },
  },
  {
    files: ["src/integrations/analytics/google-analytics.ts"],
    rules: { "prefer-rest-params": "off" },
  },
  {
    files: ["src/scripts/inline/*.js"],
    languageOptions: {
      globals: {
        document: "readonly",
        localStorage: "readonly",
        getComputedStyle: "readonly",
        matchMedia: "readonly",
        setTimeout: "readonly",
      },
    },
  },
);
