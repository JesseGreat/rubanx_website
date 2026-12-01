import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/*
  Every page on this site is prerendered at build time and nothing
  revalidates, so pages are served straight from the prerendered copies in
  Workers static assets instead of rendering on each request. This also
  matters for /opengraph-image, which reads the logo from disk: that only
  works at build time, because a Worker has no file system.

  If a page ever needs revalidation (ISR), switch to the R2 incremental
  cache: https://opennext.js.org/cloudflare/caching
*/
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
