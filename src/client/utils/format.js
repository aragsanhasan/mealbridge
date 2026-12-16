export function formatValue(field, value) {
  if (field.type === 'date') return new Date(`${value}T00:00:00`).toLocaleDateString();
  if (field.type === 'number') return Number(value).toLocaleString();
  return String(value);
}

export const title = (meta, item) => String(item[meta.fields[0].key]);
