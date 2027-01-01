import { getDaysInMonth } from "date-fns";

/**
 * Charge date of `billingDay` in a month, clamped to the month end (savy-core rule). `month`
 * may overflow (-1 → December of the previous year, 12 → January of the next one).
 * @example getMonthChargeDate(2027, 1, 31) // 2027-02-28
 */
export const getMonthChargeDate = (year: number, month: number, billingDay: number): Date => {
	const daysInMonth = getDaysInMonth(new Date(year, month, 1));
	return new Date(year, month, Math.min(billingDay, daysInMonth));
};
