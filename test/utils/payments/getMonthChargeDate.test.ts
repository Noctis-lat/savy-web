import { describe, expect, it } from "vitest";
import { getMonthChargeDate } from "@/utils/payments/getMonthChargeDate";

describe("getMonthChargeDate", () => {
	it("clamps the day to the month end, leap years included", () => {
		expect(getMonthChargeDate(2027, 1, 31)).toEqual(new Date(2027, 1, 28));
		expect(getMonthChargeDate(2028, 1, 31)).toEqual(new Date(2028, 1, 29));
		expect(getMonthChargeDate(2027, 3, 31)).toEqual(new Date(2027, 3, 30));
	});

	it("handles month overflow into the next or previous year", () => {
		expect(getMonthChargeDate(2026, 12, 15)).toEqual(new Date(2027, 0, 15));
		expect(getMonthChargeDate(2027, -1, 31)).toEqual(new Date(2026, 11, 31));
	});
});
