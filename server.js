import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { serveStatic } from './utils/serveStatic.js';
import { handleGet, handlePost, handleNews } from './handlers/routeHandlers.js';

const PORT = 8000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = http.createServer(async (req, res) => {
      const url = req.url || '/';

      // Handle API route
      if (url === '/api') {
            if (req.method === 'GET') {
                  return await handleGet(res);
            }

            if (req.method === 'POST') {
                  return await handlePost(req, res);
            }

            // method not allowed
            res.statusCode = 405;
            res.setHeader('Content-Type', 'text/plain; charset=utf-8');
            res.end('Method Not Allowed');
            return;
      }else if( url === '/api/news'){
            return await handleNews(req, res);
      }

      // For all other routes, serve static files
      try {
            await serveStatic(req, res, __dirname);
      } catch (err) {
            console.error('Error serving static file:', err);
            if (!res.writableEnded) {
                  res.statusCode = 500;
                  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
                  res.end('Server error');
            }
      }
});

server.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
});