import { format } from "date-fns";
import { es } from "date-fns/locale";
import {
	COMPARISON_PREFIX,
	DAY_COMPARISON_LABEL,
	DAY_PREVIOUS_LABEL,
	FULL_MONTH_SUFFIX,
} from "@/content/transactions/cashFlowContent";
import { formatCompactDateRange } from "@/utils/formatters/formatCompactDateRange";

type CashFlowComparisonLabels = Pick<CashFlowPeriodContext, "comparisonLabel" | "previousLabel">;

/**
 * Labels the previous range returned by the API.
 * `comparison.to` is treated as an exclusive end (rolling and custom windows end
 * exactly where the current one starts), so the displayed end is 1 ms earlier.
 */
export const getCashFlowComparisonLabels = (
	period: PeriodType,
	comparison: TransactionsInfoComparison,
): CashFlowComparisonLabels => {
	if (period === "day") {
		return { comparisonLabel: DAY_COMPARISON_LABEL, previousLabel: DAY_PREVIOUS_LABEL };
	}

	const previousStart = new Date(comparison.from);
	const shortMonth = format(previousStart, "MMM", { locale: es }).replace(/\.$/, "");

	if (period === "other_month") {
		const fullMonth = format(previousStart, "MMMM", { locale: es });
		return {
			comparisonLabel: `${COMPARISON_PREFIX} ${fullMonth} ${FULL_MONTH_SUFFIX}`,
			previousLabel: shortMonth,
		};
	}

	const exclusiveEnd = new Date(comparison.to);
	const previousEnd = new Date(Math.max(previousStart.getTime(), exclusiveEnd.getTime() - 1));
	const previousRange = formatCompactDateRange(previousStart, previousEnd);

	return {
		comparisonLabel: `${COMPARISON_PREFIX} ${previousRange}`,
		previousLabel: period === "month" ? shortMonth : previousRange,
	};
};
