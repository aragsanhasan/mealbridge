import { el } from '../utils/dom.js';

export function fieldInput(field, value = '') {
  const control = field.type === 'choice'
    ? el('select', { name: field.key }, field.options.map((o) => el('option', { value: o }, o)))
    : el('input', { name: field.key, type: field.type, min: field.type === 'number' ? 0 : null, step: field.type === 'number' ? 'any' : null, required: '' });
  if (value !== '') control.value = value;
  return el('label', {}, field.label, control, el('span', { class: 'error', 'data-error': field.key }));
}
