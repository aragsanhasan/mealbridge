import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createApp } from '../src/server/app.js';
import { Store } from '../src/server/store.js';
import { ItemService } from '../src/server/service.js';
import { seedItems } from '../src/server/seed.js';

test('API create, read, update, delete and validation', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'hk-'));
  const app = createApp(new ItemService(new Store(join(dir, 'db.json'), seedItems)), { quiet: true });
  await new Promise((done) => app.listen(0, '127.0.0.1', done));
  const base = `http://127.0.0.1:${app.address().port}`;
  const send = (method, path, body) => fetch(base + path, { method, body: body && JSON.stringify(body) });
  try {
    const { id, result, ...sample } = (await (await send('GET', '/api/items')).json())[0];
    const created = await send('POST', '/api/items', sample);
    assert.equal(created.status, 201);
    const made = await created.json();
    assert.equal((await send('PUT', `/api/items/${made.id}`, sample)).status, 200);
    assert.equal((await send('DELETE', `/api/items/${made.id}`)).status, 204);
    assert.equal((await send('GET', `/api/items/${made.id}`)).status, 404);
    assert.equal((await send('POST', '/api/items', {})).status, 422);
    assert.equal((await send('GET', '/')).status, 200);
    assert.equal((await send('GET', '/shared/schema.js')).status, 200);
    assert.equal((await send('GET', '/..%2f..%2fpackage.json')).status, 404);
  } finally {
    app.close();
    rmSync(dir, { recursive: true, force: true });
  }
});
