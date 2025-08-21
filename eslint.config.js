// eslint.config.js
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [".next", "node_modules", "dist"],
  },
  {
    files: ["**/*.{ts,tsx,js,jsx}"],
    languageOptions: {
      parser: tseslint.parser, // 👈 ensure TypeScript parser is used
    },
    rules: {
      // 🚨 everything turned off
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/ban-ts-comment": "off",
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-unsafe-call": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
      "@typescript-eslint/no-unsafe-return": "off",
      "@typescript-eslint/no-var-requires": "off",
      "no-undef": "off",
      "no-console": "off",
    },
  },
  {
    linterOptions: {
      noInlineConfig: true, // disables // eslint-disable comments too
      reportUnusedDisableDirectives: false,
    },
  },
);
