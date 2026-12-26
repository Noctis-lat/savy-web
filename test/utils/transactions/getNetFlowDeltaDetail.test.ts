import { describe, expect, it } from "vitest";
import { getNetFlowDeltaDetail } from "@/utils/transactions/getNetFlowDeltaDetail";

const MONTH_CONTEXT: CashFlowPeriodContext = {
	periodLabel: "Este mes",
	rangeLabel: "1–26 dic",
	comparisonLabel: "vs 1–26 nov",
	previousLabel: "nov",
};

describe("getNetFlowDeltaDetail", () => {
	it("adds the money difference and the compared range to a percent", () => {
		expect(
			getNetFlowDeltaDetail(
				{ kind: "percent", percent: 60.22, difference: 535950, direction: "up", tone: "good" },
				MONTH_CONTEXT,
				890000,
			),
		).toBe("+$5,359.50 vs 1–26 nov");
	});

	it("shows the previous net flow when the sign flipped", () => {
		expect(
			getNetFlowDeltaDetail(
				{
					kind: "amount",
					difference: -460000,
					direction: "down",
					tone: "bad",
					reason: "sign-flip",
				},
				{ ...MONTH_CONTEXT, previousLabel: "oct" },
				120000,
			),
		).toBe("vs oct (+$1,200.00)");
	});

	it("shows only the compared range when the previous value was zero or unchanged", () => {
		expect(
			getNetFlowDeltaDetail(
				{
					kind: "amount",
					difference: -20000,
					direction: "down",
					tone: "bad",
					reason: "previous-zero",
				},
				MONTH_CONTEXT,
				0,
			),
		).toBe("vs 1–26 nov");
		expect(getNetFlowDeltaDetail({ kind: "unchanged", tone: "neutral" }, MONTH_CONTEXT, 0)).toBe(
			"vs 1–26 nov",
		);
	});
});
