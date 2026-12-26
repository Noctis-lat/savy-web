import { describe, expect, it } from "vitest";
import { getCashFlowDeltaCopy } from "@/utils/transactions/getCashFlowDeltaCopy";

describe("getCashFlowDeltaCopy", () => {
	it("shows the unsigned percent and describes the direction", () => {
		expect(
			getCashFlowDeltaCopy(
				{ kind: "percent", percent: -13.55, difference: -285950, direction: "down", tone: "good" },
				false,
			),
		).toEqual({ text: "13.6%", accessibleText: "Bajó 13.6%" });
	});

	it("shows the signed money difference for amount deltas", () => {
		expect(
			getCashFlowDeltaCopy(
				{
					kind: "amount",
					difference: -460000,
					direction: "down",
					tone: "bad",
					reason: "sign-flip",
				},
				false,
			),
		).toEqual({ text: "−$4,600.00", accessibleText: "Bajó $4,600.00" });
	});

	it("labels new and unchanged values", () => {
		expect(getCashFlowDeltaCopy({ kind: "new", tone: "neutral" }, true).text).toBe("Nuevo");
		expect(getCashFlowDeltaCopy({ kind: "unchanged", tone: "neutral" }, true).text).toBe(
			"Igual que ayer",
		);
		expect(getCashFlowDeltaCopy({ kind: "unchanged", tone: "neutral" }, false).text).toBe(
			"Igual que el periodo anterior",
		);
	});
});
