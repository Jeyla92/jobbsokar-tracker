export function todayISO(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isBefore(a: string, b: string): boolean {
  return a < b;
}

const formatter = new Intl.DateTimeFormat('sv-SE', { day: 'numeric', month: 'short' });

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return formatter.format(new Date(y, m - 1, d));
}