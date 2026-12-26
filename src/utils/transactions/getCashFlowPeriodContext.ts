import {
	ALL_PERIOD_LABEL,
	CASH_FLOW_PERIOD_LABELS,
	CUSTOM_PERIOD_LABEL,
	MONTH_TO_DATE_HELPER,
} from "@/content/transactions/cashFlowContent";
import { getCashFlowComparisonLabels } from "@/utils/transactions/getCashFlowComparisonLabels";
import { getCashFlowRangeLabel } from "@/utils/transactions/getCashFlowRangeLabel";

type GetCashFlowPeriodContextInput = {
	period?: PeriodType;
	from?: string;
	to?: string;
	comparison: TransactionsInfoComparison | null;
	now: Date;
};

/**
 * Builds the copy that tells the user which range the KPIs cover and what
 * they are compared against. Comparison copy only exists when the API sent one.
 */
export const getCashFlowPeriodContext = ({
	period,
	from,
	to,
	comparison,
	now,
}: GetCashFlowPeriodContextInput): CashFlowPeriodContext => {
	const isCustomRange = !period && Boolean(from) && Boolean(to);
	const periodLabel = period
		? CASH_FLOW_PERIOD_LABELS[period]
		: isCustomRange
			? CUSTOM_PERIOD_LABEL
			: ALL_PERIOD_LABEL;
	const rangeLabel = getCashFlowRangeLabel({ period, from, to, now });

	if (!comparison) return { period, periodLabel, rangeLabel };

	return {
		period,
		periodLabel,
		rangeLabel,
		...getCashFlowComparisonLabels(period, comparison),
		...(period === "month" && { helperText: MONTH_TO_DATE_HELPER }),
	};
};
