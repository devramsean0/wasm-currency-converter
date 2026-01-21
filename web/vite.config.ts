import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import solidPlugin from 'vite-plugin-solid';
import devtools from 'solid-devtools/vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';

export default defineConfig({
  plugins: [
    devtools(),
    solidPlugin(),
    tailwindcss(),
    viteStaticCopy({
      targets: [
        {
          src: resolve(__dirname, '../wasm/pkg/wasm_bg.wasm'),
          dest: '.'
        }
      ]
    })
  ],
  server: {
    port: 3000,
    fs: {
      allow: [
        resolve(__dirname, '..'),
        resolve(__dirname, '../wasm/pkg')
      ]
    }
  },
  build: {
    target: 'esnext',
  },
  resolve: {
    alias: {
      'env': '/src/env-shim.js'
    }
  },
  optimizeDeps: {
    exclude: ['fortran-currency-converter']
  }
});
