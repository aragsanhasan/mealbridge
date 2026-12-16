import { score, insights } from '../shared/domain.js';
import { validateItem } from './validate.js';
import { notFound } from './errors.js';

export class ItemService {
  constructor(store) {
    this.store = store;
  }
  decorate(item) {
    return { ...item, result: score(item, this.store.all()) };
  }
  list() {
    return this.store.all().map((x) => this.decorate(x)).sort((a, b) => b.result.score - a.result.score);
  }
  get(id) {
    const item = this.store.find(id);
    if (!item) throw notFound();
    return this.decorate(item);
  }
  create(body) {
    return this.decorate(this.store.insert(validateItem(body)));
  }
  update(id, body) {
    const item = this.store.update(id, validateItem(body));
    if (!item) throw notFound();
    return this.decorate(item);
  }
  remove(id) {
    if (!this.store.remove(id)) throw notFound();
  }
  insights() {
    return insights(this.store.all());
  }
}
