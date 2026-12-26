import { describe, expect, it } from "vitest";
import { formatDeltaPercent } from "@/utils/formatters/formatDeltaPercent";

describe("formatDeltaPercent", () => {
	it("keeps at most one decimal", () => {
		expect(formatDeltaPercent(8.33)).toBe("8.3%");
	});

	it("drops the decimal for whole numbers", () => {
		expect(formatDeltaPercent(100)).toBe("100%");
	});

	it("uses the absolute value", () => {
		expect(formatDeltaPercent(-13.6)).toBe("13.6%");
	});

	it("rounds half away from zero (Intl halfExpand)", () => {
		expect(formatDeltaPercent(60.25)).toBe("60.3%");
	});

	it("groups thousands with es-MX separators", () => {
		expect(formatDeltaPercent(1250.5)).toBe("1,250.5%");
	});

	it("formats zero", () => {
		expect(formatDeltaPercent(0)).toBe("0%");
	});
});
