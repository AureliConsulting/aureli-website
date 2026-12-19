import ts from "typescript-eslint";
export default [
  ...ts.configs.recommended,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": "error",
      "no-empty": "error",
      "no-debugger": "error",
      "no-unreachable": "error",
    },
  },
];
