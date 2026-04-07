import path from 'path'
import {defineConfig} from 'vitest/config'

export default defineConfig({
    test:{
        environment: "jsdom",
        globals: true,               // allows using describe/it/expect without imports
        setupFiles: './jest.setup.ts'
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, '.'), // 👈 FIX THIS
        },
  },
})