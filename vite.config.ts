import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'local-stats-api',
      configureServer(server) {
        server.middlewares.use('/api/stats', async (req, res) => {
          try {
            const { default: handler } = await import('./api/stats.ts');
            const requestUrl = new URL(req.url ?? '', 'http://localhost');
            const response = await handler(new Request(requestUrl));

            res.statusCode = response.status;
            response.headers.forEach((value, key) => res.setHeader(key, value));
            res.end(await response.text());
          } catch (error) {
            console.error('Failed to serve local stats API:', error);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Failed to fetch stats' }));
          }
        });
      },
    },
  ],
})
