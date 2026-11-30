export const DAY_MS = 86_400_000;

/** ISO date (YYYY-MM-DD) for `days` days ago. */
export function isoDaysAgo(days: number): string {
  return new Date(Date.now() - days * DAY_MS).toISOString().slice(0, 10);
}

export function isoTimeDaysAgo(days: number): string {
  return new Date(Date.now() - days * DAY_MS).toISOString();
}

export function isWithinDays(date: string, days: number): boolean {
  return Date.now() - new Date(date).getTime() < days * DAY_MS;
}
