interface ImportMetaEnv {
  /** Endereço público do site (ex.: https://lifesolutionstech.com.br). Ver src/data/seo.ts. */
  readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
