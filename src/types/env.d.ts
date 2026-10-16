// Types for the VITE_* variables (see .env.example). They are validated at startup in
// src/config/env.ts: read them from `env`, not from `import.meta.env`.

interface ViteTypeOptions {
  // Reading an import.meta.env key that is not declared below is a type error.
  strictImportMetaEnv: unknown;
}

interface ImportMetaEnv {
  readonly VITE_APP_NAME?: string;
  readonly VITE_API_BASE_URL: string;
  readonly VITE_STORAGE_BASE_URL: string;
  readonly VITE_API_TIMEOUT_MS?: string;
  readonly VITE_API_MOCKING?: 'enabled' | 'disabled';
   readonly VITE_SOCKET_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
