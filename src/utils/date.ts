export function getFormattedDate(
  date: Date,
  format?: Intl.DateTimeFormatOptions,
) {
  const options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    ...format,
  };
  return date.toLocaleDateString(undefined, options);
}

export function getDateMinusDay(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - days);
}
