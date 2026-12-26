import { describe, expect, it } from "vitest";
import { CASH_FLOW_KPI_FIXTURES } from "@/content/transactions/cashFlowKpiFixtures";
import { getCashFlowMetricSnapshot } from "@/utils/transactions/getCashFlowMetricSnapshot";

describe("getCashFlowMetricSnapshot", () => {
	it("reads the metric, its previous value and its delta", () => {
		const snapshot = getCashFlowMetricSnapshot(
			CASH_FLOW_KPI_FIXTURES.withComparison.info,
			"expenses",
		);

		expect(snapshot).toEqual({
			current: 1824050,
			previous: 2110000,
			delta: {
				kind: "percent",
				percent: -13.55,
				difference: -285950,
				direction: "down",
				tone: "good",
			},
		});
	});

	it("returns only the current value without a comparison", () => {
		expect(
			getCashFlowMetricSnapshot(CASH_FLOW_KPI_FIXTURES.comparisonNull.info, "netFlow"),
		).toEqual({ current: 5423574 });
	});
});
