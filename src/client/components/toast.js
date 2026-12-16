import { el } from '../utils/dom.js';

export function toast(message) {
  const host = document.querySelector('#toast');
  host.replaceChildren(el('p', {}, message));
  setTimeout(() => host.replaceChildren(), 3000);
}
