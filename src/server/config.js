import { fileURLToPath } from 'node:url';

export const PORT = Number(process.env.PORT) || 3000;
export const HOST = process.env.HOST || '127.0.0.1';
export const DB_FILE = process.env.DB_FILE || fileURLToPath(new URL('../../data/db.json', import.meta.url));
export const CLIENT_DIR = fileURLToPath(new URL('../client/', import.meta.url));
export const SHARED_DIR = fileURLToPath(new URL('../shared/', import.meta.url));
