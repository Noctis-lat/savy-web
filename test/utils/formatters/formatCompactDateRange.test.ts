import { describe, expect, it } from "vitest";
import { formatCompactDateRange } from "@/utils/formatters/formatCompactDateRange";

describe("formatCompactDateRange", () => {
	it("collapses a range within the same month", () => {
		expect(formatCompactDateRange(new Date(2026, 11, 1), new Date(2026, 11, 26))).toBe("1–26 dic");
	});

	it("shows both months when they differ in the same year", () => {
		expect(formatCompactDateRange(new Date(2026, 10, 28), new Date(2026, 11, 4))).toBe(
			"28 nov – 4 dic",
		);
	});

	it("shows years when the range crosses a year", () => {
		expect(formatCompactDateRange(new Date(2025, 11, 28), new Date(2026, 0, 4))).toBe(
			"28 dic 2025 – 4 ene 2026",
		);
	});

	it("shows a single date when start and end fall on the same day", () => {
		expect(
			formatCompactDateRange(new Date(2026, 11, 26, 0, 0), new Date(2026, 11, 26, 10, 40)),
		).toBe("26 dic");
	});

	it("never renders a trailing dot on month abbreviations", () => {
		for (let month = 0; month < 12; month++) {
			const label = formatCompactDateRange(new Date(2026, month, 1), new Date(2026, month, 2));
			expect(label).not.toContain(".");
		}
	});
});
