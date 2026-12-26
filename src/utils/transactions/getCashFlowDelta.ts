import { isNetFlowSignFlip } from "@/utils/transactions/isNetFlowSignFlip";
import { getDeltaTone } from "@/utils/ui/getDeltaTone";

type GetCashFlowDeltaInput = {
	metric: CashFlowMetric;
	current: number;
	previous: number;
	/** Percent change from the API; null when the previous value was 0. */
	change: number | null;
};

/**
 * Decides how a cash-flow KPI presents its change vs the previous range.
 * Percentages are only used when they are meaningful; otherwise the money
 * difference, "new" or "unchanged" are returned. Never yields NaN/Infinity.
 */
export const getCashFlowDelta = ({
	metric,
	current,
	previous,
	change,
}: GetCashFlowDeltaInput): CashFlowDelta => {
	if (current === previous) return { kind: "unchanged", tone: "neutral" };

	const difference = current - previous;
	const direction = difference > 0 ? "up" : "down";
	const polarity: DeltaPolarity = metric === "expenses" ? "positive-is-bad" : "positive-is-good";
	const tone = getDeltaTone(difference, polarity);
	const finiteChange = change !== null && Number.isFinite(change) ? change : null;

	if (metric === "netFlow") {
		if (previous === 0) {
			return { kind: "amount", difference, direction, tone, reason: "previous-zero" };
		}

		if (isNetFlowSignFlip(current, previous)) {
			return { kind: "amount", difference, direction, tone, reason: "sign-flip" };
		}

		const percent = finiteChange ?? Math.round((difference / Math.abs(previous)) * 10000) / 100;

		return { kind: "percent", percent, difference, direction, tone };
	}

	if (metric === "expenses" && (current < 0 || previous < 0)) {
		return { kind: "amount", difference, direction, tone, reason: "negative-expenses" };
	}

	if (finiteChange === null) {
		return current === 0
			? { kind: "unchanged", tone: "neutral" }
			: { kind: "new", tone: "neutral" };
	}

	return { kind: "percent", percent: finiteChange, difference, direction, tone };
};
