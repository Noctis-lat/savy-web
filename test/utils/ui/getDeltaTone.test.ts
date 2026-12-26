import { describe, expect, it } from "vitest";
import { getDeltaTone } from "@/utils/ui/getDeltaTone";

describe("getDeltaTone", () => {
	it("treats a positive delta as good by default", () => {
		expect(getDeltaTone(5)).toBe("good");
	});

	it("treats a negative delta as bad by default", () => {
		expect(getDeltaTone(-5)).toBe("bad");
	});

	it("inverts the tone when positive is bad", () => {
		expect(getDeltaTone(5, "positive-is-bad")).toBe("bad");
		expect(getDeltaTone(-5, "positive-is-bad")).toBe("good");
	});

	it("returns neutral for zero in both polarities", () => {
		expect(getDeltaTone(0)).toBe("neutral");
		expect(getDeltaTone(0, "positive-is-bad")).toBe("neutral");
		expect(getDeltaTone(-0)).toBe("neutral");
	});

	it("returns neutral for non-finite values", () => {
		expect(getDeltaTone(Number.NaN)).toBe("neutral");
		expect(getDeltaTone(Number.POSITIVE_INFINITY)).toBe("neutral");
		expect(getDeltaTone(Number.NEGATIVE_INFINITY, "positive-is-bad")).toBe("neutral");
	});
});
