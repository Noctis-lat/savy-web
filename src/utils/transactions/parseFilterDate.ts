import { isValid } from "date-fns";

const DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Parses a transactions filter date. `yyyy-MM-dd` strings (what the date range
 * picker stores) are read as local midnight; anything else is parsed as ISO.
 * Returns undefined for missing or invalid values.
 */
export const parseFilterDate = (value: string | undefined): Date | undefined => {
	if (!value) return undefined;

	const dateOnlyMatch = DATE_ONLY_PATTERN.exec(value);
	const date = dateOnlyMatch
		? new Date(Number(dateOnlyMatch[1]), Number(dateOnlyMatch[2]) - 1, Number(dateOnlyMatch[3]))
		: new Date(value);

	return isValid(date) ? date : undefined;
};
