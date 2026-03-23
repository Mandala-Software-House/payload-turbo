import { config as nextConfig } from "./next.js";

/**
 * ESLint config for Payload CMS
 * @type {import("eslint").Linter.Config[]}
 */
export const config = [
  ...nextConfig,
  {
    ignores: ["**/*.js", "**/*.jsx", "src/app/(payload)/**/*", "src/payload-types.ts", "dist/**"],
  },
  {
    // Allow default exports for Payload config files
    files: ["src/payload.config.ts", "playwright.config.ts"],
    rules: {
      "import/no-default-export": "off",
    },
  },
];
