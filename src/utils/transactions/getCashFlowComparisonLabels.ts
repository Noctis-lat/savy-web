import { format } from "date-fns";
import { es } from "date-fns/locale";
import {
	COMPARISON_PREFIX,
	DAY_COMPARISON_LABEL,
	DAY_PREVIOUS_LABEL,
	FULL_MONTH_SUFFIX,
} from "@/content/transactions/cashFlowContent";
import { formatCompactDateRange } from "@/utils/formatters/formatCompactDateRange";
import { parseCalendarDay } from "@/utils/transactions/parseCalendarDay";

type CashFlowComparisonLabels = Pick<CashFlowPeriodContext, "comparisonLabel" | "previousLabel">;

/**
 * Labels the previous range returned by the API. Both bounds are inclusive
 * calendar days (`from` = first day 00:00Z, `to` = last day 23:59:59.999Z).
 */
export const getCashFlowComparisonLabels = (
	period: PeriodType,
	comparison: TransactionsInfoComparison,
): CashFlowComparisonLabels => {
	if (period === "day") {
		return { comparisonLabel: DAY_COMPARISON_LABEL, previousLabel: DAY_PREVIOUS_LABEL };
	}

	const previousStart = parseCalendarDay(comparison.from);
	const shortMonth = format(previousStart, "MMM", { locale: es }).replace(/\.$/, "");

	if (period === "other_month") {
		const fullMonth = format(previousStart, "MMMM", { locale: es });
		return {
			comparisonLabel: `${COMPARISON_PREFIX} ${fullMonth} ${FULL_MONTH_SUFFIX}`,
			previousLabel: shortMonth,
		};
	}

	const previousRange = formatCompactDateRange(previousStart, parseCalendarDay(comparison.to));

	return {
		comparisonLabel: `${COMPARISON_PREFIX} ${previousRange}`,
		previousLabel: period === "month" ? shortMonth : previousRange,
	};
};
