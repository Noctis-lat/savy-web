import { endOfMonth, format, startOfMonth, subDays, subMonths } from "date-fns";
import { es } from "date-fns/locale";
import {
	ALL_TIME_RANGE_LABEL,
	CASH_FLOW_ROLLING_PERIOD_DAYS,
	OPEN_RANGE_FROM_PREFIX,
	OPEN_RANGE_TO_PREFIX,
	TODAY_UNTIL_PREFIX,
} from "@/content/transactions/cashFlowContent";
import { formatCompactDateRange } from "@/utils/formatters/formatCompactDateRange";
import { parseFilterDate } from "@/utils/transactions/parseFilterDate";

type GetCashFlowRangeLabelInput = {
	period?: PeriodType;
	from?: string;
	to?: string;
	now: Date;
};

/**
 * Describes the current KPI range, mirroring the API period semantics:
 * `period` overrides from/to; rolling presets end now.
 */
export const getCashFlowRangeLabel = ({
	period,
	from,
	to,
	now,
}: GetCashFlowRangeLabelInput): string => {
	if (period === "day") {
		const shortDay = formatCompactDateRange(now, now);
		return `${shortDay}, ${TODAY_UNTIL_PREFIX} ${format(now, "HH:mm", { locale: es })}`;
	}

	if (period === "month") return formatCompactDateRange(startOfMonth(now), now);

	if (period === "other_month") {
		const previousMonth = subMonths(now, 1);
		return formatCompactDateRange(startOfMonth(previousMonth), endOfMonth(previousMonth));
	}

	const rollingDays = period ? CASH_FLOW_ROLLING_PERIOD_DAYS[period] : undefined;
	if (rollingDays !== undefined) return formatCompactDateRange(subDays(now, rollingDays), now);

	const fromDate = parseFilterDate(from);
	const toDate = parseFilterDate(to);

	if (fromDate && toDate) return formatCompactDateRange(fromDate, toDate);
	if (fromDate) return `${OPEN_RANGE_FROM_PREFIX} ${formatCompactDateRange(fromDate, fromDate)}`;
	if (toDate) return `${OPEN_RANGE_TO_PREFIX} ${formatCompactDateRange(toDate, toDate)}`;

	return ALL_TIME_RANGE_LABEL;
};
