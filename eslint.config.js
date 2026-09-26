import { readdirSync } from 'node:fs';

import js from '@eslint/js';
import pluginQuery from '@tanstack/eslint-plugin-query';
import prettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const RESTRICTED_PACKAGES = [
  {
    name: 'axios',
    message: 'Call the API through the shared client in @/apis/client (auth header, errors, timeouts).',
  },
  {
    name: 'react-router-dom',
    message:
      'React Router 8 has a single package: import from "react-router" ("react-router/dom" for RouterProvider).',
  },
];

// ---- Page and layout boundaries ------------------------------------------------------------------
// src/pages/<name>/index.tsx and src/layouts/<name>/index.tsx are the entry points; the code for each
// lives in src/components/<name>. These rules keep every page and layout to its own folder.

const PAGES_AND_LAYOUTS = {
  regex: '^@/(pages|layouts)(/|$)',
  message: 'Only the router (src/app/router.ts) imports pages and layouts.',
};

/** Blocks `@/components/<folder>` except `common` and, for a page or layout, its own folder. */
function componentFoldersExcept(own) {
  const allowed = own ? `common|${own.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}` : 'common';
  return {
    regex: `^@/components/(?!(${allowed})(/|$))`,
    message: own
      ? `Files of "${own}" may use components/${own} and components/common only. Code several pages need goes in components/common or a shared src/ folder.`
      : 'Only a page or layout imports its folder in src/components; inside that folder, use relative imports. Code several pages need goes in components/common or a shared src/ folder.',
  };
}

function restrictImports(patterns, paths = RESTRICTED_PACKAGES) {
  return { 'no-restricted-imports': ['error', { paths, patterns }] };
}

/** The folder names in src/<kind>, read at lint time, so a new page or layout is covered automatically. */
function foldersIn(kind) {
  try {
    return readdirSync(new URL(`./src/${kind}`, import.meta.url), { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);
  } catch {
    return [];
  }
}

const OWN_FOLDER_RULES = ['pages', 'layouts'].flatMap((kind) =>
  foldersIn(kind).map((name) => ({
    files: [`src/${kind}/${name}/**/*.{ts,tsx}`],
    rules: restrictImports([PAGES_AND_LAYOUTS, componentFoldersExcept(name)]),
  })),
);

export default defineConfig([
  globalIgnores(['dist', 'coverage', 'public/mockServiceWorker.js']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      pluginQuery.configs['flat/recommended'],
    ],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      'no-restricted-imports': ['error', { paths: RESTRICTED_PACKAGES }],
    },
  },
  {
    // Everything except the router: no pages, no layouts, no page's or layout's component folder.
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/app/**'],
    rules: restrictImports([PAGES_AND_LAYOUTS, componentFoldersExcept()]),
  },
  // A page or layout: its own component folder too.
  ...OWN_FOLDER_RULES,
  {
    // The shared HTTP client is the one place allowed to import axios.
    files: ['src/apis/client/**'],
    rules: restrictImports([PAGES_AND_LAYOUTS, componentFoldersExcept()], []),
  },
  {
    // Tests may export helpers next to components.
    files: ['**/*.test.{ts,tsx}', 'src/testing/**'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  // Must stay last: turns off rules that would fight Prettier's formatting.
  prettier,
]);
