import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
    {
        ignores: [
            'node_modules',
            'build',
            'public/build',
            'shopify-app-remix',
            '*/*.yml',
            '.shopify',
            'extensions/**/dist/**',
            'extensions/**/build/**',
        ],
    },
    {
        files: [
            'app/**/*.{ts,tsx,js,jsx}',
            'extensions/**/src/**/*.{ts,tsx,js,jsx}',
            'vite.config.ts',
        ],
        extends: [js.configs.recommended, ...tseslint.configs.recommended],
        languageOptions: {
            parserOptions: {
                ecmaVersion: 'latest',
                sourceType: 'module',
                ecmaFeatures: { jsx: true },
            },
            globals: {
                ...globals.browser,
                ...globals.node,
                shopify: 'readonly',
            },
        },
        rules: {},
    },
);


