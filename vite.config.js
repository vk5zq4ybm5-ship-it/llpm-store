import { copyFileSync } from "node:fs"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [
    react(),
    {
      name: "spa-fallback-404",
      closeBundle() {
        copyFileSync("dist/index.html", "dist/404.html")
      },
    },
  ],
})
