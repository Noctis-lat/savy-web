import { describe, expect, it } from "vitest";
import { getTransactionCategoryType } from "@/utils/transactions/getTransactionCategoryType";

describe("getTransactionCategoryType", () => {
	it("uses income categories for incomes", () => {
		expect(getTransactionCategoryType("INCOME")).toBe("INCOME");
	});

	it("uses expense categories for expenses and payments", () => {
		expect(getTransactionCategoryType("EXPENSE")).toBe("EXPENSE");
		expect(getTransactionCategoryType("PAYMENT")).toBe("EXPENSE");
	});

	it("keeps expense and payment on the same category type", () => {
		expect(getTransactionCategoryType("EXPENSE")).toBe(getTransactionCategoryType("PAYMENT"));
	});

	it("differs between income and expense", () => {
		expect(getTransactionCategoryType("INCOME")).not.toBe(getTransactionCategoryType("EXPENSE"));
	});
});
