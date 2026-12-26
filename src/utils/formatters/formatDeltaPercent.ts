const deltaPercentFormatter = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 1 });

/**
 * Formats the magnitude of a percent change with at most one decimal.
 * The sign is dropped: direction is conveyed by the caller (arrow, color, copy).
 *
 * @example formatDeltaPercent(8.33) // "8.3%"
 * @example formatDeltaPercent(-13.6) // "13.6%"
 */
export const formatDeltaPercent = (value: number): string => {
	return `${deltaPercentFormatter.format(Math.abs(value))}%`;
};
