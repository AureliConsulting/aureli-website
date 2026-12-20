import ts from "typescript-eslint";
export default [
  ...ts.configs.recommended,
  {
    files: ["src/studio/**/*.jsx"],
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
  },
  {
    rules: {
      "@typescript-eslint/no-unused-vars": "error",
      "no-empty": "error",
      "no-debugger": "error",
      "no-unreachable": "error",
    },
  },
];
