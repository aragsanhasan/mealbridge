import { api } from '../api.js';
import { state } from '../state.js';
import { el } from '../utils/dom.js';
import { fieldInput } from '../components/field.js';
import { toast } from '../components/toast.js';

export async function editor(id) {
  const item = id ? await api.get(id) : null;
  const form = el('form', { class: 'card' }, state.meta.fields.map((f) => fieldInput(f, item?.[f.key])), el('button', { type: 'submit' }, 'Save'));
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    try {
      const saved = id ? await api.update(id, data) : await api.create(data);
      toast('Saved');
      location.hash = `#/item/${saved.id}`;
    } catch (error) {
      form.querySelectorAll('[data-error]').forEach((n) => { n.textContent = error.details?.[n.dataset.error] || ''; });
      toast(error.message);
    }
  });
  return [el('h1', {}, `${id ? 'Edit' : 'New'} ${state.meta.singular}`), form];
}
