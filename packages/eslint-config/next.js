import pluginReactHooks from "eslint-plugin-react-hooks";
import pluginReact from "eslint-plugin-react";
import globals from "globals";
import pluginNext from "@next/eslint-plugin-next";
import { config as baseConfig } from "./base.js";

/**
 * ESLint config for Next.js apps
 * @type {import("eslint").Linter.Config[]}
 */
export const config = [
  ...baseConfig,
  pluginReact.configs.flat.recommended,
  {
    languageOptions: {
      ...pluginReact.configs.flat.recommended.languageOptions,
      globals: {
        ...globals.serviceworker,
        ...globals.browser,
      },
      parserOptions: {
        projectService: true,
      },
    },
  },
  {
    plugins: {
      "@next/next": pluginNext,
    },
    rules: {
      ...pluginNext.configs.recommended.rules,
      ...pluginNext.configs["core-web-vitals"].rules,
    },
  },
  {
    plugins: {
      "react-hooks": pluginReactHooks,
    },
    settings: {
      react: { version: "detect" },
    },
    rules: {
      ...pluginReactHooks.configs.recommended.rules,
      "react/react-in-jsx-scope": "off",

      // Next.js specific
      "no-restricted-imports": [
        "error",
        {
          name: "next/router",
          message: "Please use next/navigation instead.",
        },
      ],
    },
  },
  {
    ignores: ["**/*.js", "**/*.jsx", "src/payload-types.ts", ".next/**", "next-env.d.ts"],
  },
  {
    // Allow default exports for Next.js special files
    files: [
      "app/**/{page,layout,loading,route,error,not-found}.ts?(x)",
      "src/app/**/{page,layout,loading,route,error,not-found}.ts?(x)",
      "**/tailwind.config.ts",
      "**/next.config.ts",
    ],
    rules: {
      "import/no-default-export": "off",
    },
  },
];
