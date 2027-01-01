import { describe, expect, it } from "vitest";
import { getPaymentsMonthlyByType } from "@/utils/payments/getPaymentsMonthlyByType";
import { buildPayment } from "./paymentFixture";

describe("getPaymentsMonthlyByType", () => {
	it("sums the monthly equivalent of each type", () => {
		const totals = getPaymentsMonthlyByType([
			buildPayment({ id: "netflix", type: "SUBSCRIPTION", amount: 20000, frequency: "MONTHLY" }),
			buildPayment({ id: "icloud", type: "SUBSCRIPTION", amount: 120000, frequency: "YEARLY" }),
			buildPayment({ id: "light", type: "SERVICE", amount: 50000, frequency: "BIWEEKLY" }),
			buildPayment({ id: "gym", type: "UNCLASSIFIED", amount: 10000, frequency: "WEEKLY" }),
		]);

		expect(totals.SUBSCRIPTION).toBeCloseTo(30000);
		expect(totals.SERVICE).toBe(100000);
		expect(totals.UNCLASSIFIED).toBeCloseTo(43300);
	});

	it("returns zero for every type without items", () => {
		expect(getPaymentsMonthlyByType([])).toEqual({ SUBSCRIPTION: 0, SERVICE: 0, UNCLASSIFIED: 0 });
	});
});
