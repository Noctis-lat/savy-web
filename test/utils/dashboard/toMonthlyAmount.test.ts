import { describe, expect, it } from "vitest";
import { toMonthlyAmount } from "@/utils/dashboard/toMonthlyAmount";

describe("toMonthlyAmount", () => {
	it("applies the savy-core monthly multipliers per frequency", () => {
		expect(toMonthlyAmount(10000, "WEEKLY")).toBeCloseTo(43300);
		expect(toMonthlyAmount(350000, "BIWEEKLY")).toBe(700000);
		expect(toMonthlyAmount(22900, "MONTHLY")).toBe(22900);
		expect(toMonthlyAmount(120000, "YEARLY")).toBeCloseTo(10000);
	});
});
