import { describe, expect, it } from "vitest";
import { parseFilterDate } from "@/utils/transactions/parseFilterDate";

describe("parseFilterDate", () => {
	it("reads date-only strings as local midnight", () => {
		expect(parseFilterDate("2026-12-01")).toEqual(new Date(2026, 11, 1));
	});

	it("parses full ISO strings as instants", () => {
		const instant = new Date(2026, 11, 1, 15, 30);
		expect(parseFilterDate(instant.toISOString())).toEqual(instant);
	});

	it("returns undefined for missing or invalid values", () => {
		expect(parseFilterDate(undefined)).toBeUndefined();
		expect(parseFilterDate("")).toBeUndefined();
		expect(parseFilterDate("not-a-date")).toBeUndefined();
	});
});
