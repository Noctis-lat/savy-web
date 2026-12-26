import { describe, expect, it } from "vitest";
import { getMetricDeltaDetail } from "@/utils/transactions/getMetricDeltaDetail";

const MONTH_CONTEXT: CashFlowPeriodContext = {
	periodLabel: "Este mes",
	rangeLabel: "1–26 dic",
	comparisonLabel: "vs 1–26 nov",
	previousLabel: "nov",
};

const DAY_CONTEXT: CashFlowPeriodContext = {
	periodLabel: "Hoy",
	rangeLabel: "26 dic, hasta las 10:40",
	comparisonLabel: "vs ayer a esta hora",
	previousLabel: "ayer",
};

describe("getMetricDeltaDetail", () => {
	it("pairs a percent with the money difference and the previous value", () => {
		expect(
			getMetricDeltaDetail({
				metric: "income",
				delta: {
					kind: "percent",
					percent: 8.33,
					difference: 250000,
					direction: "up",
					tone: "good",
				},
				current: 3250000,
				previous: 3000000,
				context: MONTH_CONTEXT,
				isDayPeriod: false,
			}),
		).toEqual({ secondary: "+$2,500.00", footnote: "vs $30,000.00 en nov" });
	});

	it("compares negative expenses against the previous value", () => {
		expect(
			getMetricDeltaDetail({
				metric: "expenses",
				delta: {
					kind: "amount",
					difference: -523000,
					direction: "down",
					tone: "good",
					reason: "negative-expenses",
				},
				current: -125000,
				previous: 398000,
				context: MONTH_CONTEXT,
				isDayPeriod: false,
			}),
		).toEqual({ secondary: "vs $3,980.00" });
	});

	it("explains a new value against an empty previous range", () => {
		const newDelta: CashFlowDelta = { kind: "new", tone: "neutral" };

		expect(
			getMetricDeltaDetail({
				metric: "expenses",
				delta: newDelta,
				current: 20000,
				previous: 0,
				context: DAY_CONTEXT,
				isDayPeriod: true,
			}),
		).toEqual({ secondary: "ayer $0.00", footnote: "No hubo gastos ayer a esta hora" });

		expect(
			getMetricDeltaDetail({
				metric: "income",
				delta: newDelta,
				current: 20000,
				previous: 0,
				context: MONTH_CONTEXT,
				isDayPeriod: false,
			}),
		).toEqual({ secondary: "nov $0.00", footnote: "Sin datos del periodo anterior" });
	});

	it("distinguishes both-zero from an unchanged non-zero value", () => {
		const unchanged: CashFlowDelta = { kind: "unchanged", tone: "neutral" };

		expect(
			getMetricDeltaDetail({
				metric: "income",
				delta: unchanged,
				current: 0,
				previous: 0,
				context: DAY_CONTEXT,
				isDayPeriod: true,
			}),
		).toEqual({ footnote: "Sin ingresos en ambos periodos" });

		expect(
			getMetricDeltaDetail({
				metric: "expenses",
				delta: unchanged,
				current: 50000,
				previous: 50000,
				context: MONTH_CONTEXT,
				isDayPeriod: false,
			}),
		).toEqual({ footnote: "vs $500.00 en nov" });
	});
});
