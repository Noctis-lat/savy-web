import { startOfDay } from "date-fns";
import { getMonthChargeDate } from "@/utils/payments/getMonthChargeDate";

/** WEEKLY: nearest ISO weekday (Mon=1 … Sun=7) of `billingDays` on or after `reference`. */
const getNextWeeklyDate = (billingDays: number[], reference: Date): Date | undefined => {
	const isoWeekday = reference.getDay() === 0 ? 7 : reference.getDay();
	const offsets = billingDays
		.filter((billingDay) => Number.isInteger(billingDay) && billingDay >= 1 && billingDay <= 7)
		.map((billingDay) => (billingDay - isoWeekday + 7) % 7);
	if (offsets.length === 0) return undefined;

	const offset = Math.min(...offsets);
	return new Date(reference.getFullYear(), reference.getMonth(), reference.getDate() + offset);
};

/** BIWEEKLY/MONTHLY: nearest clamped month day of `billingDays` in this or the next month. */
const getNextMonthDayDate = (billingDays: number[], reference: Date): Date | undefined => {
	const validDays = billingDays.filter(
		(billingDay) => Number.isInteger(billingDay) && billingDay >= 1,
	);
	if (validDays.length === 0) return undefined;

	const year = reference.getFullYear();
	const month = reference.getMonth();
	const candidates = [month, month + 1].flatMap((candidateMonth) =>
		validDays.map((billingDay) => getMonthChargeDate(year, candidateMonth, billingDay)),
	);

	return candidates
		.filter((candidate) => candidate >= reference)
		.reduce<Date | undefined>(
			(nearest, candidate) => (!nearest || candidate < nearest ? candidate : nearest),
			undefined,
		);
};

/** YEARLY: month of `createdAt` (local) + `billingDays[0]`, clamped; this year or the next. */
const getNextYearlyDate = (
	createdAt: string,
	billingDays: number[],
	reference: Date,
): Date | undefined => {
	const billingDay = billingDays[0];
	if (!billingDay) return undefined;

	const month = new Date(createdAt).getMonth();
	const thisYear = getMonthChargeDate(reference.getFullYear(), month, billingDay);
	if (thisYear >= reference) return thisYear;

	return getMonthChargeDate(reference.getFullYear() + 1, month, billingDay);
};

/**
 * Next charge date of a recurring expense, on or after `today` (a charge today counts), by direct
 * arithmetic per frequency (savy-core generation rules; same results as `getBillingSchedule` for
 * WEEKLY/BIWEEKLY/MONTHLY without its day-by-day scan). Undefined when the billing days are
 * missing or invalid.
 * @example getNextChargeDate({ frequency: "YEARLY", billingDays: [31], createdAt: "2026-02-03T…" }, new Date(2026, 11, 26))
 * // 2027-02-28
 */
export const getNextChargeDate = (
	recurringExpense: Pick<RecurringExpense, "frequency" | "billingDays" | "createdAt">,
	today: Date,
): Date | undefined => {
	const { frequency, billingDays, createdAt } = recurringExpense;
	const reference = startOfDay(today);

	if (frequency === "WEEKLY") return getNextWeeklyDate(billingDays, reference);
	if (frequency === "YEARLY") return getNextYearlyDate(createdAt, billingDays, reference);
	return getNextMonthDayDate(billingDays, reference);
};
