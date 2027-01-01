import { describe, expect, it } from "vitest";
import { formatPaymentSchedule } from "@/utils/payments/formatPaymentSchedule";

const CREATED_AT = "2026-02-03T18:00:00.000Z";

describe("formatPaymentSchedule", () => {
	it("formats the weekday of weekly payments", () => {
		expect(
			formatPaymentSchedule({ frequency: "WEEKLY", billingDays: [5], createdAt: CREATED_AT }),
		).toBe("viernes");
	});

	it("formats both sorted days of biweekly payments", () => {
		expect(
			formatPaymentSchedule({
				frequency: "BIWEEKLY",
				billingDays: [30, 15],
				createdAt: CREATED_AT,
			}),
		).toBe("días 15 y 30");
	});

	it("formats the month day of monthly payments", () => {
		expect(
			formatPaymentSchedule({ frequency: "MONTHLY", billingDays: [3], createdAt: CREATED_AT }),
		).toBe("día 3");
	});

	it("formats the day and createdAt month of yearly payments", () => {
		expect(
			formatPaymentSchedule({ frequency: "YEARLY", billingDays: [22], createdAt: CREATED_AT }),
		).toBe("22 de febrero");
	});

	it("returns undefined without billing days", () => {
		expect(
			formatPaymentSchedule({ frequency: "MONTHLY", billingDays: [], createdAt: CREATED_AT }),
		).toBeUndefined();
	});
});
