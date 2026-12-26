import { describe, expect, it } from "vitest";
import { getSpendRatio } from "@/utils/transactions/getSpendRatio";

describe("getSpendRatio", () => {
	it("is hidden when there is neither income nor expenses", () => {
		expect(getSpendRatio({ totalIncome: 0, totalExpenses: 0 })).toEqual({ kind: "hidden" });
	});

	it("is hidden when expenses are negative", () => {
		expect(getSpendRatio({ totalIncome: 1000, totalExpenses: -50 })).toEqual({ kind: "hidden" });
	});

	it("reports no income when only expenses exist", () => {
		expect(getSpendRatio({ totalIncome: 0, totalExpenses: 300 })).toEqual({ kind: "no-income" });
	});

	it("returns a rounded ratio when spending is within income", () => {
		expect(getSpendRatio({ totalIncome: 3000, totalExpenses: 1000 })).toEqual({
			kind: "ratio",
			percent: 33,
			fillPercent: 33,
		});
	});

	it("returns a full ratio when expenses equal income", () => {
		expect(getSpendRatio({ totalIncome: 1000, totalExpenses: 1000 })).toEqual({
			kind: "ratio",
			percent: 100,
			fillPercent: 100,
		});
	});

	it("returns a zero ratio when there are no expenses", () => {
		expect(getSpendRatio({ totalIncome: 1000, totalExpenses: 0 })).toEqual({
			kind: "ratio",
			percent: 0,
			fillPercent: 0,
		});
	});

	it("reports overspending with the excess amount", () => {
		expect(getSpendRatio({ totalIncome: 1000, totalExpenses: 1250 })).toEqual({
			kind: "overspent",
			excess: 250,
		});
	});
});
