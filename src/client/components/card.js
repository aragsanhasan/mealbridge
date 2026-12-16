import { el } from '../utils/dom.js';
import { formatValue, title } from '../utils/format.js';
import { scoreBar } from './scoreBar.js';

export function card(meta, item) {
  return el('article', { class: 'card' },
    el('h3', {}, el('a', { href: `#/item/${item.id}` }, title(meta, item))),
    el('span', { class: 'badge' }, item.result.label),
    scoreBar(item.result.score),
    meta.fields.slice(1, 4).map((f) => el('div', { class: 'muted' }, `${f.label}: ${formatValue(f, item[f.key])}`)));
}
