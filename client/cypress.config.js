import { defineConfig } from 'cypress';

export default defineConfig({
    e2e: {
        baseURL: 'http://localhost:5173/',
        supportFile: false,
    },
    viewportWidth: 1024,
    viewportHeight: 768,
})