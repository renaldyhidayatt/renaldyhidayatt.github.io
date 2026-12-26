/// <reference types="svelte" />
/// <reference types="vite/client" />

declare module "virtual:content-meta" {
  export const postsMeta: any[];
  export const portofolioMeta: any[];
  export const cheatsheetMeta: any[];
}

type ContentItemModule = { default: any };

declare module "virtual:content-loaders" {
  export const postLoaders: Record<string, () => Promise<ContentItemModule>>;
  export const portofolioLoaders: Record<string, () => Promise<ContentItemModule>>;
  export const cheatsheetLoaders: Record<string, () => Promise<ContentItemModule>>;
}
