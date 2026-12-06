import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// One site, three pages:
//   /                    index.html                   Annual report (home)
//   /pages-that-sell/    pages-that-sell/index.html   Pages That Sell landing page
//   /onboarding/         onboarding/index.html        Client onboarding brief
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        pagesThatSell: resolve(__dirname, 'pages-that-sell/index.html'),
        onboarding: resolve(__dirname, 'onboarding/index.html'),
      },
      output: {
        // React is shared by the home page and Pages That Sell, so browsers download it once.
        manualChunks: (id) => (id.includes('node_modules/react') ? 'react' : undefined),
      },
    },
  },
});
