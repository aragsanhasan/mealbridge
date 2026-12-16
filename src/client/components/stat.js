import { el } from '../utils/dom.js';

export function stat(label, value) {
  return el('div', { class: 'card stat' }, el('span', { class: 'muted' }, label), el('b', {}, String(value)));
}
