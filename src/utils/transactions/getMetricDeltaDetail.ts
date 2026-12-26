import {
	CASH_FLOW_BOTH_ZERO_LABELS,
	CASH_FLOW_NO_PREVIOUS_DAY_LABELS,
	COMPARISON_PREFIX,
	NO_PREVIOUS_DATA_LABEL,
	PREVIOUS_VALUE_CONNECTOR,
} from "@/content/transactions/cashFlowContent";
import { formatCurrency } from "@/utils/formatters/formatCurrency";
import { formatSignedCurrency } from "@/utils/formatters/formatSignedCurrency";
import { formatCashFlowAmount } from "@/utils/transactions/formatCashFlowAmount";

type GetMetricDeltaDetailInput = {
	metric: "income" | "expenses";
	delta: CashFlowDelta;
	current: number;
	previous: number;
	context: CashFlowPeriodContext;
	isDayPeriod: boolean;
};

type MetricDeltaDetail = {
	/** Muted copy next to the pill. */
	secondary?: string;
	/** Muted line under the delta row. */
	footnote?: string;
};

/** Copy around the delta pill of an income or expenses card. */
export const getMetricDeltaDetail = ({
	metric,
	delta,
	current,
	previous,
	context,
	isDayPeriod,
}: GetMetricDeltaDetailInput): MetricDeltaDetail => {
	const { previousLabel } = context;
	const previousLine = previousLabel
		? `${COMPARISON_PREFIX} ${formatCashFlowAmount(previous)} ${PREVIOUS_VALUE_CONNECTOR} ${previousLabel}`
		: undefined;

	if (delta.kind === "percent") {
		return { secondary: formatSignedCurrency(delta.difference), footnote: previousLine };
	}

	if (delta.kind === "amount") {
		return { secondary: `${COMPARISON_PREFIX} ${formatCashFlowAmount(previous)}` };
	}

	if (delta.kind === "new") {
		return {
			secondary: [previousLabel, formatCurrency(0)].filter(Boolean).join(" "),
			footnote: isDayPeriod ? CASH_FLOW_NO_PREVIOUS_DAY_LABELS[metric] : NO_PREVIOUS_DATA_LABEL,
		};
	}

	if (current === 0 && previous === 0) return { footnote: CASH_FLOW_BOTH_ZERO_LABELS[metric] };

	return { footnote: previousLine };
};
