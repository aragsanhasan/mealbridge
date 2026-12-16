import { api } from './api.js';
import { state } from './state.js';
import { startRouter } from './router.js';
import { nav } from './components/nav.js';
import { toast } from './components/toast.js';

async function boot() {
  try {
    state.meta = await api.meta();
    startRouter(document.querySelector('#view'), (path) => {
      document.querySelector('#nav').replaceChildren(...nav(state.meta.name, path));
    });
  } catch (error) {
    toast(error.message);
  }
}

boot();
