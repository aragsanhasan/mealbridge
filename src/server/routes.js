import { meta } from '../shared/schema.js';
import { readJson } from './body.js';
import { json } from './respond.js';
import { notFound } from './errors.js';

export async function handleApi(req, res, path, service) {
  const [, resource, id] = path.split('/').filter(Boolean);
  const method = req.method;
  if (resource === 'meta' && method === 'GET') return json(res, 200, meta);
  if (resource === 'insights' && method === 'GET') return json(res, 200, service.insights());
  if (resource !== 'items') throw notFound();
  if (!id && method === 'GET') return json(res, 200, service.list());
  if (!id && method === 'POST') return json(res, 201, service.create(await readJson(req)));
  if (id && method === 'GET') return json(res, 200, service.get(id));
  if (id && method === 'PUT') return json(res, 200, service.update(id, await readJson(req)));
  if (id && method === 'DELETE') {
    service.remove(id);
    return json(res, 204);
  }
  throw notFound();
}
