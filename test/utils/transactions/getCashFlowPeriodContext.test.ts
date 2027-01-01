import { describe, expect, it } from "vitest";
import { getCashFlowPeriodContext } from "@/utils/transactions/getCashFlowPeriodContext";

const NOW = new Date(2026, 11, 26, 10, 40);

// The API sends inclusive calendar-day bounds: first day 00:00Z, last day 23:59:59.999Z.
const buildComparison = (firstDay: string, lastDay: string): TransactionsInfoComparison => ({
	from: `${firstDay}T00:00:00.000Z`,
	to: `${lastDay}T23:59:59.999Z`,
	totalIncome: 1000,
	totalExpenses: 500,
	netFlow: 500,
	change: { totalIncome: 10, totalExpenses: -5, netFlow: 20 },
});

describe("getCashFlowPeriodContext", () => {
	describe("day", () => {
		it("labels today until the current time and compares against yesterday", () => {
			const comparison = buildComparison("2026-12-25", "2026-12-25");

			expect(getCashFlowPeriodContext({ period: "day", comparison, now: NOW })).toEqual({
				period: "day",
				periodLabel: "Hoy",
				rangeLabel: "26 dic, hasta las 10:40",
				comparisonLabel: "vs ayer a esta hora",
				previousLabel: "ayer",
			});
		});

		it("pads early morning times in 24h format", () => {
			const context = getCashFlowPeriodContext({
				period: "day",
				comparison: null,
				now: new Date(2026, 11, 26, 9, 5),
			});

			expect(context.rangeLabel).toBe("26 dic, hasta las 09:05");
		});
	});

	describe("month", () => {
		it("labels the month to date and explains the same-progress comparison", () => {
			const comparison = buildComparison("2026-11-01", "2026-11-26");

			expect(getCashFlowPeriodContext({ period: "month", comparison, now: NOW })).toEqual({
				period: "month",
				periodLabel: "Este mes",
				rangeLabel: "1–26 dic",
				comparisonLabel: "vs 1–26 nov",
				previousLabel: "nov",
				helperText: "Comparamos contra el mismo avance del mes anterior.",
			});
		});

		it("omits comparison copy and helper when there is no comparison", () => {
			expect(getCashFlowPeriodContext({ period: "month", comparison: null, now: NOW })).toEqual({
				period: "month",
				periodLabel: "Este mes",
				rangeLabel: "1–26 dic",
			});
		});
	});

	describe("other_month", () => {
		it("labels the full previous month and compares against the full month before", () => {
			const comparison = buildComparison("2026-10-01", "2026-10-31");

			expect(getCashFlowPeriodContext({ period: "other_month", comparison, now: NOW })).toEqual({
				period: "other_month",
				periodLabel: "Mes pasado",
				rangeLabel: "1–30 nov",
				comparisonLabel: "vs octubre completo",
				previousLabel: "oct",
			});
		});
	});

	describe("rolling windows", () => {
		it("labels the last 7 days and the window right before", () => {
			const comparison = buildComparison("2026-12-13", "2026-12-19");

			expect(getCashFlowPeriodContext({ period: "week", comparison, now: NOW })).toEqual({
				period: "week",
				periodLabel: "Últimos 7 días",
				rangeLabel: "20–26 dic",
				comparisonLabel: "vs 13–19 dic",
				previousLabel: "13–19 dic",
			});
		});

		it("labels the last 3 months", () => {
			const comparison = buildComparison("2026-06-30", "2026-09-27");

			expect(getCashFlowPeriodContext({ period: "quarter", comparison, now: NOW })).toEqual({
				period: "quarter",
				periodLabel: "Últimos 3 meses",
				rangeLabel: "28 sep – 26 dic",
				comparisonLabel: "vs 30 jun – 27 sep",
				previousLabel: "30 jun – 27 sep",
			});
		});

		it("labels the last 6 months", () => {
			const context = getCashFlowPeriodContext({ period: "semester", comparison: null, now: NOW });

			expect(context).toEqual({
				period: "semester",
				periodLabel: "Últimos 6 meses",
				rangeLabel: "30 jun – 26 dic",
			});
		});

		it("labels the last 12 months across years", () => {
			const context = getCashFlowPeriodContext({ period: "year", comparison: null, now: NOW });

			expect(context).toEqual({
				period: "year",
				periodLabel: "Últimos 12 meses",
				rangeLabel: "27 dic 2025 – 26 dic 2026",
			});
		});
	});

	describe("custom", () => {
		it("labels the selected range and the same-length window before it", () => {
			const comparison = buildComparison("2026-11-16", "2026-11-30");

			expect(
				getCashFlowPeriodContext({ from: "2026-12-01", to: "2026-12-15", comparison, now: NOW }),
			).toEqual({
				periodLabel: "Personalizado",
				rangeLabel: "1–15 dic",
				comparisonLabel: "vs 16–30 nov",
				previousLabel: "16–30 nov",
			});
		});

		it("lets the period override from and to", () => {
			const context = getCashFlowPeriodContext({
				period: "week",
				from: "2026-01-01",
				to: "2026-01-31",
				comparison: null,
				now: NOW,
			});

			expect(context).toEqual({
				period: "week",
				periodLabel: "Últimos 7 días",
				rangeLabel: "20–26 dic",
			});
		});
	});

	describe("all time", () => {
		it("labels an unbounded range", () => {
			expect(getCashFlowPeriodContext({ comparison: null, now: NOW })).toEqual({
				periodLabel: "Todo",
				rangeLabel: "desde el inicio",
			});
		});

		it("labels an open range with only a start date", () => {
			expect(getCashFlowPeriodContext({ from: "2026-12-01", comparison: null, now: NOW })).toEqual({
				periodLabel: "Todo",
				rangeLabel: "desde 1 dic",
			});
		});

		it("labels an open range with only an end date", () => {
			expect(getCashFlowPeriodContext({ to: "2026-12-26", comparison: null, now: NOW })).toEqual({
				periodLabel: "Todo",
				rangeLabel: "hasta 26 dic",
			});
		});
	});
});
