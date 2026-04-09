import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';

module.exports = [
  {
    ignores: ['dist/**', 'node_modules/**', 'coverage/**'],
  },

  js.configs.recommended,
  ...tseslint.configs.recommended,

  {
    files: ['src/**/*.ts', 'apps/**/*.ts', 'libs/**/*.ts', 'test/**/*.ts'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: __dirname,
      },
      globals: {
        ...globals.node,
        ...globals.jest,
      },
    },
    rules: {
      'no-useless-constructor': 'off',
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "off"
    },
  },
];