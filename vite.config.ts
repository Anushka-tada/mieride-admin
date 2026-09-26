import { fileURLToPath, URL } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  // Loads .env, .env.[mode], .env.[mode].local and the shell environment, including keys WITHOUT the
  // VITE_ prefix. Those stay here in Node and never reach the browser bundle.
  const env = loadEnv(mode, process.cwd(), '');

  // Fail the build, not the deployed page, when a required URL is missing.
  if (command === 'build') {
    const missing = ['VITE_API_BASE_URL', 'VITE_STORAGE_BASE_URL'].filter((key) => !env[key]);
    if (missing.length > 0) {
      throw new Error(
        `${missing.join(' and ')} not set for mode "${mode}". Set them in the build environment or in .env.${mode}.local (see .env.example).`,
      );
    }
  }

  const proxyTarget = env.DEV_PROXY_TARGET;

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      // Mirrors "paths" in tsconfig.app.json.
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            // The framework changes rarely: in its own chunk it stays cached across app releases.
            groups: [
              { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler|react-router)[\\/]/ },
            ],
          },
        },
      },
    },
    server: {
      // Optional single-origin setup for local development against a remote API (see .env.example).
      proxy: proxyTarget
        ? {
            '/api': { target: proxyTarget, changeOrigin: true },
            '/storage': { target: proxyTarget, changeOrigin: true },
          }
        : undefined,
    },
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/testing/setup-tests.ts'],
      restoreMocks: true,
    },
  };
});
