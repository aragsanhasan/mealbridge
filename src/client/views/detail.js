import { api } from '../api.js';
import { state } from '../state.js';
import { el } from '../utils/dom.js';
import { formatValue, title } from '../utils/format.js';
import { scoreBar } from '../components/scoreBar.js';

export async function detail(id) {
  const item = await api.get(id);
  const remove = async () => {
    if (!confirm('Delete this record?')) return;
    await api.remove(id);
    location.hash = '#/items';
  };
  return [
    el('h1', {}, title(state.meta, item)),
    el('section', { class: 'card' },
      el('span', { class: 'badge' }, item.result.label),
      scoreBar(item.result.score),
      el('p', {}, `Score ${item.result.score}/100`),
      el('ul', {}, item.result.tips.map((t) => el('li', {}, t)))),
    el('section', { class: 'card' }, state.meta.fields.map((f) => el('p', {}, el('b', {}, `${f.label}: `), formatValue(f, item[f.key])))),
    el('p', {}, el('a', { href: `#/edit/${id}`, class: 'button' }, 'Edit'), ' ', el('button', { class: 'danger', onclick: remove }, 'Delete')),
  ];
}
