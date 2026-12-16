import { api } from '../api.js';
import { state } from '../state.js';
import { el } from '../utils/dom.js';
import { stat } from '../components/stat.js';
import { card } from '../components/card.js';

export async function dashboard() {
  const [items, notes] = await Promise.all([api.list(), api.insights()]);
  const average = items.length ? Math.round(items.reduce((t, x) => t + x.result.score, 0) / items.length) : 0;
  return [
    el('h1', {}, state.meta.tagline),
    el('div', { class: 'stats' }, stat('Total records', items.length), stat('Average score', average), stat('Top score', items[0]?.result.score ?? 0)),
    el('section', { class: 'card' }, el('h3', {}, 'Insights'), el('ul', {}, notes.map((n) => el('li', {}, n)))),
    el('h2', {}, 'Needs attention first'),
    el('div', { class: 'grid' }, items.slice(0, 3).map((x) => card(state.meta, x))),
  ];
}
