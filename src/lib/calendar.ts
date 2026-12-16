export const iso = (date: Date) => date.toISOString().slice(0, 10);
export const add = (date: Date, days: number) =>
  new Date(+date + days * 86400000);
export const weekStart = (date: Date) => iso(add(date, -date.getUTCDay()));
export const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
export const weekUrl = (week: string, latest: string) =>
  week === latest ? "/" : `/week/${week}/`;

export function weekRange(first: string, latest: string) {
  const weeks: string[] = [];
  for (let week = latest; week >= first; week = iso(add(new Date(week), -7))) {
    weeks.push(week);
  }
  return weeks;
}
