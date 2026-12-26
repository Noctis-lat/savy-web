import { COMPARISON_PREFIX } from "@/content/transactions/cashFlowContent";
import { formatSignedCurrency } from "@/utils/formatters/formatSignedCurrency";

/**
 * Muted copy shown next to the net-flow delta pill.
 * - percent: money difference and compared range ("+$5,359.50 vs 1–26 nov").
 * - sign flip: previous net flow, since the pill already shows the difference.
 * - previous zero / unchanged: only the compared range.
 */
export const getNetFlowDeltaDetail = (
	delta: CashFlowDelta,
	context: CashFlowPeriodContext,
	previousNetFlow: number,
): string | undefined => {
	const { comparisonLabel, previousLabel } = context;

	if (delta.kind === "percent") {
		return [formatSignedCurrency(delta.difference), comparisonLabel].filter(Boolean).join(" ");
	}

	if (delta.kind === "amount" && delta.reason === "sign-flip" && previousLabel) {
		return `${COMPARISON_PREFIX} ${previousLabel} (${formatSignedCurrency(previousNetFlow)})`;
	}

	return comparisonLabel;
};
