import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import ts from 'typescript-eslint';

export default ts.config(
  { ignores: ['**/dist', '.nx', 'node_modules'] },
  js.configs.recommended,
  ts.configs.recommended,
  {
    files: ['packages/content/**', '**/scripts/**', '**/*.config.*'],
    languageOptions: { globals: globals.node },
  },
  { files: ['apps/web/src/**', 'packages/scenes/**'], extends: [reactHooks.configs.flat.recommended] },
);
