import { dashboard } from './views/dashboard.js';
import { list } from './views/list.js';
import { editor } from './views/editor.js';
import { detail } from './views/detail.js';
import { toast } from './components/toast.js';

const routes = { '': dashboard, items: list, new: editor, edit: editor, item: detail };

export function startRouter(root, onChange) {
  const render = async () => {
    const [name = '', id] = location.hash.slice(2).split('/');
    const view = routes[name] || dashboard;
    onChange(name);
    try {
      root.replaceChildren(...(await view(id)));
    } catch (error) {
      toast(error.message);
    }
  };
  addEventListener('hashchange', render);
  render();
}
