import { isSameDay } from "date-fns";

/**
 * Nearest upcoming charge among the active items (inactive ones are not charged).
 * Undefined when nothing has a next charge. `nextCharges` is the precomputed id → next charge map.
 */
export const getNextPaymentCharge = (
	recurringExpenses: RecurringExpense[],
	nextCharges: Map<string, Date | undefined>,
): NextPaymentCharge | undefined => {
	const charges = recurringExpenses
		.filter((recurringExpense) => recurringExpense.isActive)
		.map((recurringExpense) => ({
			recurringExpense,
			date: nextCharges.get(recurringExpense.id),
		}))
		.filter((charge): charge is { recurringExpense: RecurringExpense; date: Date } => !!charge.date)
		.sort((previous, next) => previous.date.getTime() - next.date.getTime());

	const nearest = charges[0];
	if (!nearest) return undefined;

	const sameDayCount = charges.filter((charge) => isSameDay(charge.date, nearest.date)).length - 1;

	return { ...nearest, sameDayCount };
};
