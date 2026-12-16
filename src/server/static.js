import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { CLIENT_DIR, SHARED_DIR } from './config.js';
import { notFound } from './errors.js';

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };

export async function serveStatic(res, path) {
  const shared = path.startsWith('/shared/');
  const root = shared ? SHARED_DIR : CLIENT_DIR;
  const relative = shared ? path.slice('/shared/'.length) : path === '/' ? 'index.html' : path.slice(1);
  const file = normalize(join(root, relative));
  if (!file.startsWith(normalize(root + sep))) throw notFound();
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': `${TYPES[extname(file)] || 'application/octet-stream'}; charset=utf-8` });
    res.end(body);
  } catch {
    throw notFound();
  }
}
