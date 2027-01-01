/**
 * Reads an API calendar-day timestamp as a local date. The API stores a calendar
 * day D as `D 00:00Z` (ranges end at `D 23:59:59.999Z`), so the UTC date parts are
 * the calendar day, whatever the browser time zone.
 *
 * @example parseCalendarDay("2026-12-13T00:00:00.000Z") // local Dec 13, 00:00
 * @example parseCalendarDay("2026-12-19T23:59:59.999Z") // local Dec 19, 00:00
 */
export const parseCalendarDay = (value: string): Date => {
	const date = new Date(value);
	return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
};
