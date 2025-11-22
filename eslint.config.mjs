import unusedImports from "eslint-plugin-unused-imports";
import reactHooks from "eslint-plugin-react-hooks";
import stylistic from "@stylistic/eslint-plugin";
import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
export default tseslint.config(

  {
    ignores: ["node_modules", "dist", "build"],
  },
  eslint.configs.recommended,
  tseslint.configs.recommended,
  reactHooks.configs["recommended-latest"],
  stylistic.configs.customize({
    indent: 2,
    quotes: "double",
    semi: true,
    jsx: false,
    quoteProps: "as-needed",
    braceStyle: "1tbs",
  }),
  {
    plugins: {
      "unused-imports": unusedImports,
    },
    rules: {
      "unused-imports/no-unused-imports": "error",
      "no-console": "error",
      "no-warning-comments": "warn",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          ignoreRestSiblings: true,
        },
      ],
    },
  },
  {
    files: ["**/*.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "TSTypeAliasDeclaration",
          message: "Declaring 'type' inside a component file is not allowed. Move type definitions to a separate `*.types.ts` file.",
        },
        {
          selector: "TSInterfaceDeclaration",
          message: "Declaring 'interface' inside a component file is not allowed. Move interface definitions to a separate `*.types.ts` file.",
        },
        {
          selector: "CallExpression[callee.name='styled']",
          message: "Using 'styled' directly in the component file is not allowed. Move the styled components to a separate `*.styled.ts` file.",
        },
        {
          selector: "JSXAttribute[name.name='sx'] > JSXExpressionContainer > ObjectExpression[properties.length>5]",
          message: "Using more than 5 style rules in the 'sx' prop is not allowed.",
        },
      ],
    },
  },
  {
    files: ["**/*.styled.ts"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "TSTypeAliasDeclaration",
          message: "Declaring 'type' inside a styled file is not allowed. Move type definitions to a separate `*.types.ts` file.",
        },
        {
          selector: "TSInterfaceDeclaration",
          message: "Declaring 'interface' inside a styled file is not allowed. Move type definitions to a separate `*.types.ts` file.",
        },
      ],
    },
  },
  {
    files: ["**/*.types.ts"],
    rules: {
      "no-restricted-syntax": "off",
    },
  },
);
