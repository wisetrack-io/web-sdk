import { defineConfig } from "vite";
import { resolve } from "path";

// WT_ENV=debug|stage serves the example against the local non-production build
// (run `npm run build:debug` / `npm run build:stage` in the SDK root first).
const wtEnv = process.env.WT_ENV;
const sdkBuildAlias =
  wtEnv && wtEnv !== "production"
    ? { wisetrack: resolve(__dirname, `../../builds/${wtEnv}/esm/index.js`) }
    : undefined;

export default defineConfig({
  resolve: {
    alias: sdkBuildAlias,
  },
  server: {
    port: 3002,
    open: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        journey: resolve(__dirname, "journey/index.html"),
      },
    },
  },
});
