import js from '@eslint/js';
import prettierConfig from 'eslint-config-prettier';
import * as prettierPlugin from 'eslint-plugin-prettier';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['dist', 'node_modules', 'eslint.config.ts']
  },
  js.configs.recommended,
  prettierConfig,
  reactHooksPlugin.configs['recommended-latest'],
  reactRefresh.configs.vite,
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  {
    files: ['**/*.{ts,tsx}'],
    extends: ['plugin:prettier/recommended'],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
        ecmaFeatures: {
          jsx: true
        }
      },
      ecmaVersion: 2020,
      globals: globals.browser
    },
    plugins: {
      react: reactPlugin,
      prettier: prettierPlugin
    },
    rules: {
      ...reactPlugin.configs.recommended.rules,
      'prettier/prettier': 'error',
      'react/jsx-sort-props': [
        'error',
        {
          callbacksLast: true,
          shorthandFirst: true,
          multiline: 'first',
          ignoreCase: false,
          reservedFirst: true
        }
      ]
    }
  }
);
