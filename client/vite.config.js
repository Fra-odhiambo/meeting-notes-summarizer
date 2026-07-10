import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// During local development, the frontend runs on port 5173 and the backend
// on port 5000. The proxy below means: any request the frontend makes to
// "/api/..." gets forwarded to http://localhost:5000/api/... automatically.
// This avoids CORS headaches and means your frontend code can just call
// fetch('/api/summaries') without worrying about the full URL.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
