import { resolve } from 'path'
import swc from 'unplugin-swc'
import { defineConfig } from 'vitest/config'
import tsConfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
    test: {
        include: ['**/*.e2e-test.ts'],
        globals: true,
        root: './',
        globalSetup: ['./test/global-setup-e2e.ts'],
        hookTimeout: 30000,
        testTimeout: 30000,
    },
    plugins: [
        tsConfigPaths(),
        swc.vite({
            module: { type: 'es6' },
        }),
    ],
    resolve: {
        alias: {
            src: resolve(__dirname, './src'),
            '@': resolve(__dirname, './src'),
        },
    },
})