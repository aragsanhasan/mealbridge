import { el } from '../utils/dom.js';

export function scoreBar(score) {
  return el('div', { class: 'bar', title: `Score ${score}/100` }, el('span', { style: `width:${score}%` }));
}
