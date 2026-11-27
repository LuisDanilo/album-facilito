/** @type {import('eslint').Linter.Config} */
const eslintConfig = {
  ignores: [".next/", "dist/"],
  languageOptions: {
    sourceType: "module",
    ecmaVersion: 2022,
    sourceType: "typescript",
  },
  rules: {
    "no-console": "warn",
    "no-unused-vars": "warn",
    "eqeqeq": "error",
    "strict": "error",
  },
}

export default eslintConfig