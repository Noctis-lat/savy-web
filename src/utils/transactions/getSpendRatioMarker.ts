/**
 * Previous-range spend ratio (rounded percent) used as a marker on the spend bar.
 * Undefined when there is no previous range or the ratio is not meaningful.
 * The value is not clamped: positioning the marker is the UI's job.
 */
export const getSpendRatioMarker = (previous: CashFlowTotals | undefined): number | undefined => {
	if (!previous) return undefined;
	if (previous.totalIncome <= 0 || previous.totalExpenses < 0) return undefined;

	return Math.round((previous.totalExpenses / previous.totalIncome) * 100);
};
