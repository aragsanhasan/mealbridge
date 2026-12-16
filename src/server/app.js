import { createServer } from 'node:http';
import { handleApi } from './routes.js';
import { serveStatic } from './static.js';
import { json } from './respond.js';
import { log } from './logger.js';

export function createApp(service, { quiet = false } = {}) {
  return createServer(async (req, res) => {
    const started = Date.now();
    try {
      const path = new URL(req.url, 'http://localhost').pathname;
      if (path.startsWith('/api/')) await handleApi(req, res, path, service);
      else await serveStatic(res, path);
    } catch (error) {
      const status = error.status || 500;
      if (status === 500) console.error(error);
      json(res, status, { error: status === 500 ? 'Server error' : error.message, details: error.details });
    }
    if (!quiet) log(req.method, req.url, res.statusCode, started);
  });
}
