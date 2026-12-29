import { readFileSync } from "node:fs"
import { defineConfig } from "rolldown"

const { version } = JSON.parse(readFileSync("./package.json", "utf8"))
const banner = `/*\n * TurboMorph ${version}\n */`

export default defineConfig({
  input: "src/index.ts",
  external: ["@hotwired/turbo", "morphdom"],
  transform: {
    target: "es2017",
  },
  output: [
    {
      name: "TurboMorph",
      file: "dist/turbo-morph.umd.js",
      format: "umd",
      exports: "named",
      postBanner: banner,
      strict: true,
      generatedCode: {
        symbols: false,
      },
      globals: {
        "@hotwired/turbo": "Turbo",
        morphdom: "morphdom",
      },
    },
    {
      file: "dist/turbo-morph.js",
      format: "es",
      postBanner: banner,
    },
  ],
})
