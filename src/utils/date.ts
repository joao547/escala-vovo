export function normalizeDate(date: Date): Date {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
}

export function diffInDays(date: Date, start: Date): number {
  const d1 = normalizeDate(date).getTime();
  const d2 = normalizeDate(start).getTime();

  const MS_PER_DAY = 1000 * 60 * 60 * 24;
  return Math.floor((d1 - d2) / MS_PER_DAY);
}
