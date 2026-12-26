import { describe, expect, it } from "vitest";
import { formatCashFlowAmount } from "@/utils/transactions/formatCashFlowAmount";

describe("formatCashFlowAmount", () => {
	it("formats positive and zero amounts without a sign", () => {
		expect(formatCashFlowAmount(3250000)).toBe("$32,500.00");
		expect(formatCashFlowAmount(0)).toBe("$0.00");
	});

	it("keeps the minus sign for negative amounts", () => {
		expect(formatCashFlowAmount(-125000)).toBe("−$1,250.00");
	});
});
