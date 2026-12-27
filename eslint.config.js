import { registerHooks } from 'node:module';
import config from '@tada5hi/eslint-config';

// typescript-eslint parses with the classic (JS) compiler API, which
// typescript@7 does not ship: inside the ESLint process, resolve
// `typescript` to the dev-only TypeScript 6 alias.
registerHooks({
    resolve(specifier, context, nextResolve) {
        if (specifier === 'typescript' || specifier.startsWith('typescript/lib/')) {
            return nextResolve(`typescript6${specifier.slice('typescript'.length)}`, context);
        }

        return nextResolve(specifier, context);
    },
});

export default [
    ...await config(),
    {
        ignores: ['**/dist/**', '**/.vitepress/cache/**'],
    },
    {
        // Public subpath entries (@routup/basic/body, ./cookie, ./query) re-exporting the underlying plugins.
        files: ['packages/basic/src/{body,cookie,query}.ts'],
        rules: {
            '@tada5hi/no-reexport-shims': 'off',
        },
    },
    {
        // Decorator samples declare a controller next to its middlewares or parent class.
        files: ['packages/docs/examples/decorators/**/*.ts', 'packages/docs/test/unit/examples/decorators.spec.ts'],
        rules: {
            'max-classes-per-file': 'off',
        },
    },
    {
        // Docs samples print their output; the pages show what they print.
        files: ['packages/docs/examples/**/*.ts'],
        rules: {
            'no-console': 'off',
        },
    },
    {
        rules: {
            '@typescript-eslint/no-unused-vars': 'off',
            // Error.isError and Uint8Array base64 helpers are not available on every supported Node version (engines: >=22).
            'unicorn/prefer-error-is-error': 'off',
            'unicorn/prefer-uint8array-base64': 'off',
        },
    },
];
