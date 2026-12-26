import { formatCurrency } from "@/utils/formatters/formatCurrency";

const MINUS_SIGN = "\u2212";

/**
 * Formats a money amount (same units as `formatCurrency`) with an explicit sign.
 * Negative values use the typographic minus sign (U+2212); zero has no sign.
 *
 * @example formatSignedCurrency(150000) // "+$1,500.00"
 * @example formatSignedCurrency(-340000) // "−$3,400.00"
 */
export const formatSignedCurrency = (value: number): string => {
	const formatted = formatCurrency(Math.abs(value));

	if (value > 0) return `+${formatted}`;
	if (value < 0) return `${MINUS_SIGN}${formatted}`;

	return formatted;
};
