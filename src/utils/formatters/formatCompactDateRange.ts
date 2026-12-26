import { format, isSameDay, isSameMonth, isSameYear } from "date-fns";
import { es } from "date-fns/locale";

/**
 * Formats a date range compactly with Spanish short month names.
 *
 * @example formatCompactDateRange(new Date(2026, 11, 1), new Date(2026, 11, 26)) // "1–26 dic"
 * @example formatCompactDateRange(new Date(2026, 10, 28), new Date(2026, 11, 4)) // "28 nov – 4 dic"
 * @example formatCompactDateRange(new Date(2025, 11, 28), new Date(2026, 0, 4)) // "28 dic 2025 – 4 ene 2026"
 * @example formatCompactDateRange(new Date(2026, 11, 26), new Date(2026, 11, 26)) // "26 dic"
 */
export const formatCompactDateRange = (start: Date, end: Date): string => {
	// date-fns `es` may render abbreviations with a trailing dot depending on the version.
	const formatEs = (date: Date, pattern: string): string =>
		format(date, pattern, { locale: es }).replace(/\.$/, "");

	if (isSameDay(start, end)) return formatEs(end, "d MMM");

	if (isSameMonth(start, end)) return `${format(start, "d")}–${formatEs(end, "d MMM")}`;

	if (isSameYear(start, end)) return `${formatEs(start, "d MMM")} – ${formatEs(end, "d MMM")}`;

	return `${formatEs(start, "d MMM")} ${format(start, "yyyy")} – ${formatEs(end, "d MMM")} ${format(end, "yyyy")}`;
};
