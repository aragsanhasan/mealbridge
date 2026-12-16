import { el } from '../utils/dom.js';

export const empty = (message) => el('p', { class: 'muted' }, message);
