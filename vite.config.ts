import { readFileSync } from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";

const root = import.meta.dirname;
// Dev server: render the same static HTML the build writes, on every request.
const pages = (): Plugin => ({
  name: "cambrias-pages",
  apply: "serve",
  configureServer(server) {
    return () => {
      server.middlewares.use(async (req, res, next) => {
        try {
          const url = new URL(req.originalUrl ?? "/", "http://localhost").pathname;
          if (/\.\w+$/.test(url) && !url.endsWith(".html")) return next();
          const { buildPage } = await import("./scripts/page.mjs");
          const app = await server.ssrLoadModule("/src/entry-server.tsx");
          const template = await server.transformIndexHtml(url, readFileSync(path.join(root, "index.html"), "utf8"));
          res.statusCode = app.routes.includes(url) ? 200 : 404;
          res.setHeader("Content-Type", "text/html");
          res.end(buildPage(template, app, url));
        } catch (e) { next(e); }
      });
    };
  },
});
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [pages()],
  appType: "custom",
  esbuild: { jsx: "automatic" },
  build: {
    outDir: isSsrBuild ? "dist-server" : "dist", emptyOutDir: true, copyPublicDir: !isSsrBuild, assetsInlineLimit: 0, target: "es2022",
    ...(isSsrBuild ? {} : { rollupOptions: { input: "index.html" } }),
  },
}));
