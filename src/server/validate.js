import { HttpError } from './errors.js';
import { meta } from '../shared/schema.js';

function check(field, value) {
  const text = String(value ?? '').trim();
  if (!text) return { error: 'is required' };
  if (field.type === 'number') {
    const n = Number(text);
    return Number.isFinite(n) && n >= 0 ? { value: n } : { error: 'must be a number, 0 or more' };
  }
  if (field.type === 'choice') {
    return field.options.includes(text) ? { value: text } : { error: 'is not an allowed option' };
  }
  if (field.type === 'date') {
    const ok = /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(text));
    return ok ? { value: text } : { error: 'must be a date (YYYY-MM-DD)' };
  }
  return text.length <= 120 ? { value: text } : { error: 'is too long' };
}

export function validateItem(body) {
  if (!body || typeof body !== 'object') throw new HttpError(400, 'Body must be an object');
  const data = {};
  const details = {};
  for (const field of meta.fields) {
    const result = check(field, body[field.key]);
    if (result.error) details[field.key] = `${field.label} ${result.error}`;
    else data[field.key] = result.value;
  }
  if (Object.keys(details).length) throw new HttpError(422, 'Validation failed', details);
  return data;
}
