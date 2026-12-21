import { defineConfig } from "wxt";
import release from "./release-config.json";
export default defineConfig({
  manifestVersion: 3,
  vite: () => ({ build: { modulePreload: false } }),
  manifest: {
    name: "一隅 Nook",
    description:
      "在 Firefox 新标签页打开一隅的公开首页。登录后可查看私人收藏。",
    homepage_url: "https://github.com/zzpice/zzp-extension",
    icons: { 48: "brand/nook.svg", 96: "brand/nook.svg" },
    incognito: "not_allowed",
    browser_specific_settings: {
      gecko: {
        id: release.id,
        update_url: release.updateUrl,
        strict_min_version: "142.0",
        data_collection_permissions: { required: ["none"] },
      },
    },
    content_security_policy: {
      extension_pages:
        "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'",
    },
  },
});
