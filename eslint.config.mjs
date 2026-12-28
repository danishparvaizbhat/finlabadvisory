import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Colours live in app/globals.css and lib/brand.ts only.
    files: ["components/**/*.tsx", "app/**/*.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "Literal[value=/#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\\b/]",
          message: "Use a colour token instead of a hex value.",
        },
      ],
    },
  },
  globalIgnores([".next/**", ".open-next/**", ".wrangler/**", "out/**", "next-env.d.ts"]),
]);
