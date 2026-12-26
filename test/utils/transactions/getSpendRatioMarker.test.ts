import { describe, expect, it } from "vitest";
import { getSpendRatioMarker } from "@/utils/transactions/getSpendRatioMarker";

describe("getSpendRatioMarker", () => {
	it("is undefined without a previous period", () => {
		expect(getSpendRatioMarker(undefined)).toBeUndefined();
	});

	it("is undefined when the previous income was not positive", () => {
		expect(getSpendRatioMarker({ totalIncome: 0, totalExpenses: 500 })).toBeUndefined();
		expect(getSpendRatioMarker({ totalIncome: -10, totalExpenses: 500 })).toBeUndefined();
	});

	it("is undefined when the previous expenses were negative", () => {
		expect(getSpendRatioMarker({ totalIncome: 1000, totalExpenses: -1 })).toBeUndefined();
	});

	it("returns the rounded previous ratio", () => {
		expect(getSpendRatioMarker({ totalIncome: 3000, totalExpenses: 2000 })).toBe(67);
	});

	it("does not clamp ratios above 100", () => {
		expect(getSpendRatioMarker({ totalIncome: 1000, totalExpenses: 1500 })).toBe(150);
	});
});
