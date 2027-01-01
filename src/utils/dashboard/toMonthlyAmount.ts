/** savy-core `MONTHLY_MULTIPLIER` / `RECURRING_MONTHLY_MULTIPLIER` (dashboard.service.ts). */
const MONTHLY_MULTIPLIERS: Record<RecurringExpenseFrequency, number> = {
	WEEKLY: 4.33,
	BIWEEKLY: 2,
	MONTHLY: 1,
	YEARLY: 1 / 12,
};

/**
 * Monthly equivalent of a recurring amount (cents, not rounded), with the same multipliers the
 * backend uses for `estimatedMonthlyTotal`.
 * @example toMonthlyAmount(350000, "BIWEEKLY") // 700000
 */
export const toMonthlyAmount = (amount: number, frequency: RecurringExpenseFrequency): number =>
	amount * MONTHLY_MULTIPLIERS[frequency];
