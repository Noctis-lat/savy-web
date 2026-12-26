import { describe, expect, it } from "vitest";
import { formatSignedCurrency } from "@/utils/formatters/formatSignedCurrency";

describe("formatSignedCurrency", () => {
	it("prefixes positive amounts with a plus sign", () => {
		expect(formatSignedCurrency(150000)).toBe("+$1,500.00");
	});

	it("prefixes negative amounts with a Unicode minus sign", () => {
		expect(formatSignedCurrency(-340000)).toBe("\u2212$3,400.00");
	});

	it("formats zero without a sign", () => {
		expect(formatSignedCurrency(0)).toBe("$0.00");
		expect(formatSignedCurrency(-0)).toBe("$0.00");
	});
});
