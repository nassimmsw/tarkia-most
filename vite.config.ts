import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'local-api-routes',
      configureServer(server) {
        const apiRoutes = {
          '/api/stats': () => import('./api/stats.ts'),
          '/api/videos': () => import('./api/videos.ts'),
        };

        server.middlewares.use(async (req, res, next) => {
          const requestUrl = new URL(req.url ?? '', 'http://localhost');
          const route = apiRoutes[requestUrl.pathname as keyof typeof apiRoutes];

          if (!route) {
            next();
            return;
          }

          try {
            const { default: handler } = await route();
            const response = await handler(new Request(requestUrl));

            res.statusCode = response.status;
            response.headers.forEach((value, key) => res.setHeader(key, value));
            res.end(await response.text());
          } catch (error) {
            console.error('Failed to serve local API:', error);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Failed to fetch API route' }));
          }
        });
      },
    },
  ],
})
