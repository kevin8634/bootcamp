/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_BASE?: string;
  readonly VITE_VOTE_BACKEND?: 'local' | 'supabase';
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  readonly VITE_VOTE_URL?: string;
  readonly VITE_VOTE_SESSION?: string;
  readonly VITE_SIGNUP_URL?: string;
  readonly VITE_DEMO_LLM_URL?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
