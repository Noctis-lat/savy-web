import { toMonthlyAmount } from "@/utils/dashboard/toMonthlyAmount";

/**
 * Monthly amount (cents, not rounded) of each recurring expense type, with the savy-core
 * dashboard multipliers so "Pagos fijos" and Inicio "Tu mes" agree.
 */
export const getPaymentsMonthlyByType = (
	recurringExpenses: RecurringExpense[],
): Record<RecurringExpenseType, number> => {
	const totals: Record<RecurringExpenseType, number> = {
		SUBSCRIPTION: 0,
		SERVICE: 0,
		UNCLASSIFIED: 0,
	};

	for (const recurringExpense of recurringExpenses) {
		totals[recurringExpense.type] += toMonthlyAmount(
			recurringExpense.amount,
			recurringExpense.frequency,
		);
	}

	return totals;
};
