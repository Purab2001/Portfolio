import { defineConfig } from 'astro/config';
import { site } from './src/data/site.ts';

export default defineConfig({
  site: site.url,
  // One page: inline the stylesheet so it never blocks first paint.
  build: { inlineStylesheets: 'always' },
});
