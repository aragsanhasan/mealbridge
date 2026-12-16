import { meta } from '../shared/schema.js';
import { isoInDays } from '../shared/dates.js';

const rows = [["Rice and beans","Cafe Amal",40,1,"available"],["Fresh bread","City Bakery",25,0,"available"],["Vegetable soup","Home kitchen",8,2,"claimed"],["Fruit boxes","Green Market",60,4,"available"],["Sandwiches","Office Hub",15,-1,"delivered"]];

export function seedItems() {
  return rows.map((row, index) => {
    const item = { id: String(index + 1) };
    meta.fields.forEach((field, i) => {
      item[field.key] = field.type === 'date' ? isoInDays(row[i]) : row[i];
    });
    return item;
  });
}
