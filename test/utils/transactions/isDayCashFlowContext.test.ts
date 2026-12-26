import { describe, expect, it } from "vitest";
import { isDayCashFlowContext } from "@/utils/transactions/isDayCashFlowContext";

describe("isDayCashFlowContext", () => {
	it("detects the today vs yesterday comparison from the period, not from the copy", () => {
		expect(
			isDayCashFlowContext({
				period: "day",
				periodLabel: "Hoy",
				rangeLabel: "26 dic",
				comparisonLabel: "any copy",
				previousLabel: "ayer",
			}),
		).toBe(true);
	});

	it("is false for other periods or without comparison", () => {
		expect(
			isDayCashFlowContext({
				period: "month",
				periodLabel: "Este mes",
				rangeLabel: "1–26 dic",
				comparisonLabel: "vs ayer a esta hora",
			}),
		).toBe(false);
		expect(isDayCashFlowContext({ period: "day", periodLabel: "Hoy", rangeLabel: "26 dic" })).toBe(
			false,
		);
	});
});
