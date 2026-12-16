async function request(path, options = {}) {
  const res = await fetch(`/api${path}`, { headers: { 'Content-Type': 'application/json' }, ...options });
  if (res.status === 204) return null;
  const body = await res.json();
  if (!res.ok) throw Object.assign(new Error(body.error), { details: body.details });
  return body;
}

export const api = {
  meta: () => request('/meta'),
  list: () => request('/items'),
  get: (id) => request(`/items/${encodeURIComponent(id)}`),
  insights: () => request('/insights'),
  create: (data) => request('/items', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/items/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id) => request(`/items/${encodeURIComponent(id)}`, { method: 'DELETE' }),
};
