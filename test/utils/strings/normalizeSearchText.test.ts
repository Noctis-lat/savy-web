import { describe, expect, it } from "vitest";
import { normalizeSearchText } from "@/utils/strings/normalizeSearchText";

describe("normalizeSearchText", () => {
	it("removes accents, lowercases and trims", () => {
		expect(normalizeSearchText(" Nómina ÁGUILA ")).toBe("nomina aguila");
	});
});
