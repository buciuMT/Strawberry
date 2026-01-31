// Spunem TypeScript-ului că aceste module există, dar nu au tipuri stricte
declare module 'single-file-core';
declare module 'single-file/cli/back-ends/webdriver-gecko'; 

interface ImportMetaEnv {
  readonly WXT_APP_URL: string;
  readonly WXT_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}