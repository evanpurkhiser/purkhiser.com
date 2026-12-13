import {defineConfig, defineWorker} from 'cf/config';

export default defineConfig({
  worker: defineWorker(({isPreview}) => ({
    name: 'purkhiser-electronics',
    compatibilityDate: '2026-12-13',
    domains: isPreview ? undefined : ['purkhiser.com', 'www.purkhiser.com'],
    workersDev: true,
    previewUrls: true,
    assets: {notFoundHandling: 'single-page-application'},
  })),
});
