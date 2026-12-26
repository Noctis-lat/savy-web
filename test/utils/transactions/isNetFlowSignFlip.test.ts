import { describe, expect, it } from "vitest";
import { isNetFlowSignFlip } from "@/utils/transactions/isNetFlowSignFlip";

describe("isNetFlowSignFlip", () => {
	it("detects a flip from positive to negative and back", () => {
		expect(isNetFlowSignFlip(-100, 200)).toBe(true);
		expect(isNetFlowSignFlip(100, -200)).toBe(true);
	});

	it("treats exactly one zero side as a flip", () => {
		expect(isNetFlowSignFlip(0, 200)).toBe(true);
		expect(isNetFlowSignFlip(-100, 0)).toBe(true);
	});

	it("does not flag same-sign values", () => {
		expect(isNetFlowSignFlip(100, 200)).toBe(false);
		expect(isNetFlowSignFlip(-100, -200)).toBe(false);
	});

	it("does not flag both zero", () => {
		expect(isNetFlowSignFlip(0, 0)).toBe(false);
	});
});
