import dns from 'node:dns';
import { defineConfig } from 'vite';

dns.setDefaultResultOrder('verbatim');

export default defineConfig(() => {
  return {
    base: './',
    build: {
      chunkSizeWarningLimit: 6000,
      emptyOutDir: true,
      outDir: '../../website',
    },
    css: {
      preprocessorOptions: {
        scss: {
          quietDeps: true,
        },
      },
    },
    preview: {
      port: 8888,
    },
    optimizeDeps: {
      // During local PivotTable development the writer can change without a package version change.
      exclude: ['excel-builder-vanilla/pivot'],
    },
    server: {
      port: 8888,
      cors: true,
      host: 'localhost',
      hmr: {
        clientPort: 8888,
      },
      watch: {
        followSymlinks: false,
      },
    },
  };
});
