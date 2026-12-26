import { CASH_FLOW_METRIC_FIELDS } from "@/content/transactions/cashFlowContent";
import { getCashFlowDelta } from "@/utils/transactions/getCashFlowDelta";

type CashFlowMetricSnapshot = {
	current: number;
	/** Undefined when the API sent no comparison. */
	previous?: number;
	/** Undefined when the API sent no comparison. */
	delta?: CashFlowDelta;
};

/** Reads one metric from the KPI info, with its delta when there is a comparison. */
export const getCashFlowMetricSnapshot = (
	info: TransactionsInfo,
	metric: CashFlowMetric,
): CashFlowMetricSnapshot => {
	const field = CASH_FLOW_METRIC_FIELDS[metric];
	const current = info[field];
	const { comparison } = info;

	if (!comparison) return { current };

	const previous = comparison[field];
	const delta = getCashFlowDelta({
		metric,
		current,
		previous,
		change: comparison.change[field],
	});

	return { current, previous, delta };
};
