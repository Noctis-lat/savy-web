/**
 * Share of income spent in a range.
 * - hidden: nothing to compare, or expenses are negative (refunds outweigh spending).
 * - no-income: there are expenses but no income.
 * - ratio: spending within income; `fillPercent` is clamped to 100.
 * - overspent: expenses exceed a positive income; `excess` is the money over.
 */
export const getSpendRatio = ({ totalIncome, totalExpenses }: CashFlowTotals): SpendRatio => {
	if (totalExpenses < 0) return { kind: "hidden" };

	if (totalIncome <= 0) {
		return totalExpenses > 0 ? { kind: "no-income" } : { kind: "hidden" };
	}

	if (totalExpenses > totalIncome) {
		return { kind: "overspent", excess: totalExpenses - totalIncome };
	}

	const percent = Math.round((totalExpenses / totalIncome) * 100);

	return { kind: "ratio", percent, fillPercent: Math.min(percent, 100) };
};
