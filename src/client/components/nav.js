import { el } from '../utils/dom.js';

export function nav(name, active) {
  const link = (key, label) => el('a', { href: `#/${key}`, class: key === active ? 'active' : '' }, label);
  return [el('strong', {}, name), link('', 'Dashboard'), link('items', 'Browse'), link('new', 'Add new')];
}
