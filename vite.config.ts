import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt'],
      manifest: {
        name: 'AcadeMetrics — Smart CGPA Dashboard',
        short_name: 'AcadeMetrics',
        description: 'Track, analyze, predict and improve your CGPA with AI-powered insights.',
        theme_color: '#09101d',
        background_color: '#0f172a',
        display: 'standalone'
      }
    })
  ]
});
