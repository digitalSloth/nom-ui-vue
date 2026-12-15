import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import {readFileSync} from 'fs'
import {resolve} from 'path'

const pkg = JSON.parse(readFileSync(resolve(__dirname, 'package.json'), 'utf8'))

// Dependencies and peers stay as imports in the output, so an app keeps a
// single copy of Vue, reka-ui and the rest. A package's subpath imports
// count as that package.
const externals: string[] = [
  ...Object.keys(pkg.dependencies ?? {}),
  ...Object.keys(pkg.peerDependencies ?? {}),
]
const isExternal = (id: string) =>
  externals.some((name) => id === name || id.startsWith(`${name}/`))

// `vite` serves the demo; `vite build` compiles the library into dist/.
// Type declarations come from `vue-tsc -p tsconfig.build.json`.
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      'nom-ui-vue': resolve(__dirname, './src'),
    },
  },
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, 'src/index.ts'),
        charts: resolve(__dirname, 'src/charts.ts'),
        'components/index': resolve(__dirname, 'src/components/index.ts'),
        'composables/index': resolve(__dirname, 'src/composables/index.ts'),
        'lib/utils': resolve(__dirname, 'src/lib/utils.ts'),
      },
      formats: ['es'],
    },
    // Readable output with source maps, so stack traces and debugging in
    // an app point back at the original components.
    minify: false,
    sourcemap: true,
    rolldownOptions: {
      external: isExternal,
      // One output module per source module, so an app's bundler drops
      // the components it never imports.
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
  },
})
