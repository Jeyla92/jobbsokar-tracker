/** Dagens datum i lokal tid som YYYY-MM-DD (inte toISOString, som ger UTC). */
export function todayISO(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Datumsträngar i formatet YYYY-MM-DD kan jämföras direkt som text. */
export function isBefore(a: string, b: string): boolean {
  return a < b;
}

const formatter = new Intl.DateTimeFormat('sv-SE', { day: 'numeric', month: 'short' });

/** "2026-12-14" blir "14 dec." */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return formatter.format(new Date(y, m - 1, d));
}