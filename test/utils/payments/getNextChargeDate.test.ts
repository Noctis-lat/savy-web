import { describe, expect, it } from "vitest";
import { getNextChargeDate } from "@/utils/payments/getNextChargeDate";

const CREATED_AT = "2026-02-03T18:00:00.000Z";

describe("getNextChargeDate", () => {
	it("returns today when a weekly charge falls today", () => {
		// 2026-12-25 is a Friday (ISO 5).
		const today = new Date(2026, 11, 25, 15, 30);

		expect(
			getNextChargeDate({ frequency: "WEEKLY", billingDays: [5], createdAt: CREATED_AT }, today),
		).toEqual(new Date(2026, 11, 25));
	});

	it("returns the next weekday for a weekly charge, Sunday as 7", () => {
		expect(
			getNextChargeDate(
				{ frequency: "WEEKLY", billingDays: [7], createdAt: CREATED_AT },
				new Date(2026, 11, 25),
			),
		).toEqual(new Date(2026, 11, 27));
	});

	it("returns the nearest of both biweekly days, rolling into next month", () => {
		const payment = {
			frequency: "BIWEEKLY" as const,
			billingDays: [30, 15],
			createdAt: CREATED_AT,
		};

		expect(getNextChargeDate(payment, new Date(2026, 11, 10))).toEqual(new Date(2026, 11, 15));
		expect(getNextChargeDate(payment, new Date(2026, 11, 31))).toEqual(new Date(2027, 0, 15));
	});

	it("clamps a monthly day to the month end", () => {
		expect(
			getNextChargeDate(
				{ frequency: "MONTHLY", billingDays: [31], createdAt: CREATED_AT },
				new Date(2027, 1, 1),
			),
		).toEqual(new Date(2027, 1, 28));
	});

	it("uses the createdAt month for yearly charges, clamped and rolled to next year", () => {
		expect(
			getNextChargeDate(
				{ frequency: "YEARLY", billingDays: [31], createdAt: CREATED_AT },
				new Date(2026, 11, 26),
			),
		).toEqual(new Date(2027, 1, 28));
		expect(
			getNextChargeDate(
				{ frequency: "YEARLY", billingDays: [10], createdAt: CREATED_AT },
				new Date(2026, 0, 5),
			),
		).toEqual(new Date(2026, 1, 10));
	});

	it("returns undefined without valid billing days", () => {
		expect(
			getNextChargeDate(
				{ frequency: "MONTHLY", billingDays: [], createdAt: CREATED_AT },
				new Date(2026, 11, 26),
			),
		).toBeUndefined();
		expect(
			getNextChargeDate(
				{ frequency: "WEEKLY", billingDays: [9], createdAt: CREATED_AT },
				new Date(2026, 11, 26),
			),
		).toBeUndefined();
	});
});
