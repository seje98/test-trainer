import { defineConfig } from 'vite';
import autoprefixer from 'autoprefixer';

export default defineConfig(({ mode }) => ({
  base: './',
  build: {
    outDir: mode === 'development' ? 'dist/dev' : 'dist/prod',
    modulePreload: {
      polyfill: false
    },
    rollupOptions: {
      output: {
        entryFileNames: mode === 'development' ? '[name].js' : '[name].min.js',
        chunkFileNames: mode === 'development' ? '[name].js' : '[name].min.js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name.endsWith('.css')) {
            return mode === 'development' ? 'styles.css' : 'styles.min.css';
          }
          return mode === 'development' ? '[name].[ext]' : '[name].min.[ext]';
        }
      }
    },
    minify: mode === 'production',
    sourcemap: false
  },
  css: {
    devSourcemap: true,
    postcss: {
      plugins: [
        autoprefixer
      ]
    }
  },
  server: {
    host: true,
    port: 5173,
    open: true,
    watch: {
      usePolling: true
    }
  }
}));