import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";

function pagesBase(): string {
  const value = process.env.BASE_PATH;
  if (!value || value === "/") return "/";
  const withLeading = value.startsWith("/") ? value : `/${value}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

function prefixPublicAssetUrls(base: string): Plugin {
  return {
    name: "prefix-public-asset-urls",
    transform(code, id) {
      if (base === "/") return;
      const file = id.split("?")[0].replaceAll("\\", "/");
      if (!file.endsWith("/src/style.css")) return;
      const doubled = `url("${base}${base.slice(1)}`;
      const single = `url("${base}`;
      let next = code;
      while (next.includes(doubled)) next = next.replaceAll(doubled, single);
      next = next.replaceAll('url("/fonts/', `url("${base}fonts/`);
      return next === code ? undefined : next;
    },
  };
}

function writeNoJekyll(): Plugin {
  return {
    name: "write-nojekyll",
    closeBundle() {
      writeFileSync(resolve(import.meta.dirname, "dist/.nojekyll"), "");
    },
  };
}

// Keep Blender's stable source/export paths, while production URLs identify
// exact bytes and can be cached without revalidation across deployments.
const models = ["archive-cassette", "archive-assembly"].map(name => {
  const source = readFileSync(`public/assets/${name}.glb`);
  const hash = createHash("sha256").update(source).digest("hex").slice(0,16);
  return { key:`assets/${name}.glb`, fileName:`assets/${name}.${hash}.glb`, source };
});
const hasNovecento = ["Normal", "DemiBold", "Bold"].every(weight =>
  existsSync(`public/fonts/novecento/webFonts/NovecentoSansWide${weight}/font.woff2`),
);

export default defineConfig(({ mode }) => {
  const base = mode === "wallpaper" ? "./" : pagesBase();
  return {
    base,
    define: {
      __RHINE_MODELS__: JSON.stringify(Object.fromEntries(models.map(model => [model.key,model.fileName]))),
      __RHINE_NOVECENTO__: JSON.stringify(hasNovecento),
    },
    plugins: [
      {
        name: "versioned-model-assets", apply: "build",
        buildStart() { for (const model of models) this.emitFile({type:"asset",fileName:model.fileName,source:model.source}); },
      },
      ...(mode === "wallpaper" ? [{
        name: "wallpaper-host",
        transformIndexHtml(html: string) {
          return { html: html.replace(/\s*<link rel="manifest"[^>]*>/, ""), tags: [{
            tag: "script", children: readFileSync("wallpaper/host.js", "utf8"), injectTo: "head-prepend" as const,
          }] };
        },
      }] : []),
      ...(mode === "wallpaper" ? [] : [prefixPublicAssetUrls(base), writeNoJekyll()]),
    ],
  };
});
