import { api } from '../api.js';
import { state } from '../state.js';
import { el } from '../utils/dom.js';
import { card } from '../components/card.js';
import { empty } from '../components/empty.js';

export async function list() {
  const items = await api.list();
  const grid = el('div', { class: 'grid' });
  const draw = () => {
    const query = state.query.toLowerCase();
    const found = items.filter((x) => state.meta.fields.some((f) => String(x[f.key]).toLowerCase().includes(query)));
    grid.replaceChildren(...(found.length ? found.map((x) => card(state.meta, x)) : [empty('Nothing matches.')]));
  };
  const search = el('input', { type: 'search', placeholder: 'Search…', value: state.query, oninput: (e) => { state.query = e.target.value; draw(); } });
  draw();
  return [el('h1', {}, state.meta.plural), el('p', {}, search), grid];
}
