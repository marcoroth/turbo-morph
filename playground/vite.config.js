import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"

export default defineConfig({
  resolve: {
    alias: {
      "turbo-morph": fileURLToPath(new URL("../dist/turbo-morph.js", import.meta.url)),
    },
  },
})
