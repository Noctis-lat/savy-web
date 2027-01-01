import { describe, expect, it } from "vitest";
import { getCashFlowRangeLabel } from "@/utils/transactions/getCashFlowRangeLabel";

const NOW = new Date(2026, 11, 26, 10, 40);

describe("getCashFlowRangeLabel", () => {
	describe("rolling windows (N calendar days, today included)", () => {
		it("labels the last 7 days as today and the 6 days before", () => {
			expect(getCashFlowRangeLabel({ period: "week", now: NOW })).toBe("20–26 dic");
		});

		it("labels the last 90 days", () => {
			expect(getCashFlowRangeLabel({ period: "quarter", now: NOW })).toBe("28 sep – 26 dic");
		});

		it("labels the last 180 days", () => {
			expect(getCashFlowRangeLabel({ period: "semester", now: NOW })).toBe("30 jun – 26 dic");
		});

		it("labels the last 365 days across years", () => {
			expect(getCashFlowRangeLabel({ period: "year", now: NOW })).toBe("27 dic 2025 – 26 dic 2026");
		});

		it("starts the window on the same calendar day at any time of day", () => {
			const lateNight = new Date(2026, 11, 26, 23, 59);

			expect(getCashFlowRangeLabel({ period: "week", now: lateNight })).toBe("20–26 dic");
		});

		it("lets the period override from and to", () => {
			expect(
				getCashFlowRangeLabel({ period: "week", from: "2026-01-01", to: "2026-01-31", now: NOW }),
			).toBe("20–26 dic");
		});
	});

	describe("calendar periods", () => {
		it("labels today until the current time", () => {
			expect(getCashFlowRangeLabel({ period: "day", now: NOW })).toBe("26 dic, hasta las 10:40");
		});

		it("labels the month to date", () => {
			expect(getCashFlowRangeLabel({ period: "month", now: NOW })).toBe("1–26 dic");
		});

		it("labels the whole previous month", () => {
			expect(getCashFlowRangeLabel({ period: "other_month", now: NOW })).toBe("1–30 nov");
		});

		it("labels December of the previous year in January", () => {
			expect(getCashFlowRangeLabel({ period: "other_month", now: new Date(2027, 0, 15) })).toBe(
				"1–31 dic",
			);
		});
	});

	describe("without period", () => {
		it("labels a custom range", () => {
			expect(getCashFlowRangeLabel({ from: "2026-12-01", to: "2026-12-15", now: NOW })).toBe(
				"1–15 dic",
			);
		});

		it("labels an unbounded range", () => {
			expect(getCashFlowRangeLabel({ now: NOW })).toBe("desde el inicio");
		});
	});
});
