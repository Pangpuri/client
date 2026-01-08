interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_DEFAULT_THEME: "light" | "dark";
  readonly VITE_APP_NAME: string;
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
