import { copyFileSync } from "node:fs"
import { join } from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

const pagesPath = process.env.PAGES_BASE_PATH?.replace(/^\/+|\/+$/g, "")
const siteUrl = process.env.SITE_URL || "https://vk5zq4ybm5-ship-it.github.io/llpm-store/"
const shareImage = new URL("images/llpm-share.jpg", siteUrl.replace(/\/?$/, "/")).href

export default defineConfig({
  base: pagesPath ? `/${pagesPath}/` : "/",
  plugins: [
    react(),
    {
      name: "store-share-image",
      transformIndexHtml(html) {
        return html.replaceAll("__LLPM_SHARE_IMAGE__", shareImage)
      },
    },
    {
      name: "spa-fallback-404",
      apply: "build",
      writeBundle({ dir }) {
        copyFileSync(join(dir, "index.html"), join(dir, "404.html"))
      },
    },
  ],
})
