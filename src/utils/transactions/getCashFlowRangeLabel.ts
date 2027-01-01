import { endOfMonth, format, startOfDay, startOfMonth, subDays, subMonths } from "date-fns";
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
 * Describes the current KPI range, mirroring the API period semantics in local time:
 * `period` overrides from/to; `day` and `month` end now; `other_month` is the whole
 * previous calendar month; rolling presets span N calendar days, today included.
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
	if (rollingDays !== undefined) {
		return formatCompactDateRange(startOfDay(subDays(now, rollingDays - 1)), now);
	}

	const fromDate = parseFilterDate(from);
	const toDate = parseFilterDate(to);

	if (fromDate && toDate) return formatCompactDateRange(fromDate, toDate);
	if (fromDate) return `${OPEN_RANGE_FROM_PREFIX} ${formatCompactDateRange(fromDate, fromDate)}`;
	if (toDate) return `${OPEN_RANGE_TO_PREFIX} ${formatCompactDateRange(toDate, toDate)}`;

	return ALL_TIME_RANGE_LABEL;
};
