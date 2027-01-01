import { describe, expect, it } from "vitest";
import { parseCalendarDay } from "@/utils/transactions/parseCalendarDay";

describe("parseCalendarDay", () => {
	it("reads a day start as that calendar day at local midnight", () => {
		expect(parseCalendarDay("2026-12-13T00:00:00.000Z")).toEqual(new Date(2026, 11, 13));
	});

	it("reads a day end as that same calendar day at local midnight", () => {
		expect(parseCalendarDay("2026-12-19T23:59:59.999Z")).toEqual(new Date(2026, 11, 19));
	});

	it("keeps the year when the day is January 1st", () => {
		expect(parseCalendarDay("2027-01-01T00:00:00.000Z")).toEqual(new Date(2027, 0, 1));
	});
});
