import { describe, expect, it } from "vitest";
import { getCashFlowDelta } from "@/utils/transactions/getCashFlowDelta";

describe("getCashFlowDelta", () => {
	describe("unchanged", () => {
		it("returns unchanged when current equals previous for every metric", () => {
			for (const metric of ["income", "expenses", "netFlow"] as const) {
				expect(getCashFlowDelta({ metric, current: 500, previous: 500, change: 0 })).toEqual({
					kind: "unchanged",
					tone: "neutral",
				});
			}
		});

		it("returns unchanged when both are zero and change is null", () => {
			expect(
				getCashFlowDelta({ metric: "netFlow", current: 0, previous: 0, change: null }),
			).toEqual({
				kind: "unchanged",
				tone: "neutral",
			});
		});
	});

	describe("income", () => {
		it("returns a good percent when income grows", () => {
			expect(
				getCashFlowDelta({ metric: "income", current: 1200, previous: 1000, change: 20 }),
			).toEqual({
				kind: "percent",
				percent: 20,
				difference: 200,
				direction: "up",
				tone: "good",
			});
		});

		it("returns a bad percent when income drops", () => {
			expect(
				getCashFlowDelta({ metric: "income", current: 800, previous: 1000, change: -20 }),
			).toEqual({
				kind: "percent",
				percent: -20,
				difference: -200,
				direction: "down",
				tone: "bad",
			});
		});

		it("returns new when there was no previous income", () => {
			expect(
				getCashFlowDelta({ metric: "income", current: 800, previous: 0, change: null }),
			).toEqual({
				kind: "new",
				tone: "neutral",
			});
		});
	});

	describe("expenses", () => {
		it("returns a bad percent when expenses grow", () => {
			expect(
				getCashFlowDelta({ metric: "expenses", current: 1100, previous: 1000, change: 10 }),
			).toEqual({
				kind: "percent",
				percent: 10,
				difference: 100,
				direction: "up",
				tone: "bad",
			});
		});

		it("returns a good percent when expenses drop", () => {
			expect(
				getCashFlowDelta({ metric: "expenses", current: 900, previous: 1000, change: -10 }),
			).toEqual({
				kind: "percent",
				percent: -10,
				difference: -100,
				direction: "down",
				tone: "good",
			});
		});

		it("returns new when there were no previous expenses", () => {
			expect(
				getCashFlowDelta({ metric: "expenses", current: 300, previous: 0, change: null }),
			).toEqual({
				kind: "new",
				tone: "neutral",
			});
		});

		it("returns an amount when the current expenses are negative", () => {
			expect(
				getCashFlowDelta({ metric: "expenses", current: -200, previous: 1000, change: -120 }),
			).toEqual({
				kind: "amount",
				difference: -1200,
				direction: "down",
				tone: "good",
				reason: "negative-expenses",
			});
		});

		it("returns an amount when the previous expenses are negative", () => {
			expect(
				getCashFlowDelta({ metric: "expenses", current: 500, previous: -100, change: null }),
			).toEqual({
				kind: "amount",
				difference: 600,
				direction: "up",
				tone: "bad",
				reason: "negative-expenses",
			});
		});
	});

	describe("netFlow", () => {
		it("returns an amount when the previous net flow was zero", () => {
			expect(
				getCashFlowDelta({ metric: "netFlow", current: 500, previous: 0, change: null }),
			).toEqual({
				kind: "amount",
				difference: 500,
				direction: "up",
				tone: "good",
				reason: "previous-zero",
			});
		});

		it("returns an amount when the net flow flips sign", () => {
			expect(
				getCashFlowDelta({ metric: "netFlow", current: -300, previous: 200, change: -250 }),
			).toEqual({
				kind: "amount",
				difference: -500,
				direction: "down",
				tone: "bad",
				reason: "sign-flip",
			});
		});

		it("treats a drop to zero as a sign flip", () => {
			expect(
				getCashFlowDelta({ metric: "netFlow", current: 0, previous: 200, change: -100 }),
			).toEqual({
				kind: "amount",
				difference: -200,
				direction: "down",
				tone: "bad",
				reason: "sign-flip",
			});
		});

		it("returns a percent when the sign holds", () => {
			expect(
				getCashFlowDelta({ metric: "netFlow", current: 300, previous: 200, change: 50 }),
			).toEqual({
				kind: "percent",
				percent: 50,
				difference: 100,
				direction: "up",
				tone: "good",
			});
		});

		it("computes the percent against the absolute previous value when change is missing", () => {
			expect(
				getCashFlowDelta({ metric: "netFlow", current: -300, previous: -200, change: null }),
			).toEqual({
				kind: "percent",
				percent: -50,
				difference: -100,
				direction: "down",
				tone: "bad",
			});
		});
	});

	it("never returns non-finite numbers", () => {
		const delta = getCashFlowDelta({
			metric: "income",
			current: 100,
			previous: 50,
			change: Number.POSITIVE_INFINITY,
		});

		expect(delta).toEqual({ kind: "new", tone: "neutral" });
	});
});
