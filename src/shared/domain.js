import { daysUntil } from './dates.js';

const clamp = (n) => Math.max(0, Math.min(100, Math.round(n)));
const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
const sum = (list, key) => list.reduce((total, x) => total + Number(x[key] || 0), 0);

function evaluate(x) {
    const days = daysUntil(x.expires);
    if (x.status === 'delivered') return { score: 0, label: 'Delivered', tips: ['Nice work, this one reached people.'] };
    if (days < 0) return { score: 0, label: 'Expired', tips: ['Do not serve. Remove this listing.'] };
    const s = 80 - days * 20 + Math.min(x.servings, 40) / 2 - (x.status === 'claimed' ? 30 : 0);
    return { score: s, label: s >= 70 ? 'Urgent' : 'Open', tips: [`${days} day(s) left to use`, `Feeds about ${x.servings} people`] };
  }

function insights(all) {
    const open = all.filter((x) => x.status === 'available' && daysUntil(x.expires) >= 0);
    return [`${sum(open, 'servings')} servings waiting to be claimed`, `${sum(all.filter((x) => x.status === 'delivered'), 'servings')} servings delivered`, `${open.filter((x) => daysUntil(x.expires) <= 1).length} listing(s) expire by tomorrow`];
  }

export function score(item, all) {
  const result = evaluate(item, all);
  return { ...result, score: clamp(result.score) };
}

export { insights };
