import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';
import { randomUUID } from 'node:crypto';

export class Store {
  constructor(file, seed = () => []) {
    this.file = file;
    this.items = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : seed();
    this.save();
  }
  save() {
    mkdirSync(dirname(this.file), { recursive: true });
    writeFileSync(this.file, JSON.stringify(this.items, null, 2));
  }
  all() {
    return this.items;
  }
  find(id) {
    return this.items.find((x) => x.id === id);
  }
  insert(data) {
    const item = { id: randomUUID(), ...data };
    this.items.push(item);
    this.save();
    return item;
  }
  update(id, data) {
    const item = this.find(id);
    if (!item) return null;
    Object.assign(item, data);
    this.save();
    return item;
  }
  remove(id) {
    const before = this.items.length;
    this.items = this.items.filter((x) => x.id !== id);
    this.save();
    return this.items.length < before;
  }
}
