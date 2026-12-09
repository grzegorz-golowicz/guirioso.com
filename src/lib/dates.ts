/** Formats a date as YYYY-MM-DD for mono metadata. */
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
