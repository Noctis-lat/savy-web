import {
	DELTA_DOWN_LABEL,
	DELTA_NEW_LABEL,
	DELTA_UNCHANGED_DAY_LABEL,
	DELTA_UNCHANGED_LABEL,
	DELTA_UP_LABEL,
} from "@/content/transactions/cashFlowContent";
import { formatCurrency } from "@/utils/formatters/formatCurrency";
import { formatDeltaPercent } from "@/utils/formatters/formatDeltaPercent";
import { formatSignedCurrency } from "@/utils/formatters/formatSignedCurrency";

type CashFlowDeltaCopy = {
	/** Text shown inside the pill. */
	text: string;
	/** Full sentence for assistive technologies; the pill text otherwise. */
	accessibleText: string;
};

/**
 * Copy for a delta pill. Percent deltas show the unsigned magnitude (the arrow
 * conveys direction); amount deltas show the signed money difference.
 */
export const getCashFlowDeltaCopy = (
	delta: CashFlowDelta,
	isDayPeriod: boolean,
): CashFlowDeltaCopy => {
	if (delta.kind === "new") return { text: DELTA_NEW_LABEL, accessibleText: DELTA_NEW_LABEL };

	if (delta.kind === "unchanged") {
		const text = isDayPeriod ? DELTA_UNCHANGED_DAY_LABEL : DELTA_UNCHANGED_LABEL;
		return { text, accessibleText: text };
	}

	const verb = delta.direction === "up" ? DELTA_UP_LABEL : DELTA_DOWN_LABEL;

	if (delta.kind === "percent") {
		const text = formatDeltaPercent(delta.percent);
		return { text, accessibleText: `${verb} ${text}` };
	}

	return {
		text: formatSignedCurrency(delta.difference),
		accessibleText: `${verb} ${formatCurrency(Math.abs(delta.difference))}`,
	};
};
