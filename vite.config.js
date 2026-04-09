import { defineConfig } from 'vite'

const wasmMimePlugin = {
  name: 'wasm-mime',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url && req.url.endsWith('.wasm')) {
        res.setHeader('Content-Type', 'application/wasm')
      }
      next()
    })
  },
}

export default defineConfig({
  plugins: [wasmMimePlugin],
  publicDir: 'public',

  server: {
    port: 3008,
    headers: {
      'Cross-Origin-Embedder-Policy': 'require-corp',
      'Cross-Origin-Opener-Policy': 'same-origin',
    },
  },

  preview: {
    port: 3008,
    headers: {
      'Cross-Origin-Embedder-Policy': 'require-corp',
      'Cross-Origin-Opener-Policy': 'same-origin',
    },
  },

  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 5000,
  },

  assetsInclude: [
    '**/*.wasm', '**/*.arcd0', '**/*.arci0',
    '**/*.dmanifest0', '**/*.projectc0', '**/*.der0',
  ],
})
