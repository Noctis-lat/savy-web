import { describe, expect, it } from "vitest";
import { formatMovementsCount } from "@/utils/transactions/formatMovementsCount";

describe("formatMovementsCount", () => {
	it("uses the singular for one movement", () => {
		expect(formatMovementsCount(1)).toBe("1 movimiento");
	});

	it("uses the plural otherwise", () => {
		expect(formatMovementsCount(0)).toBe("0 movimientos");
		expect(formatMovementsCount(47)).toBe("47 movimientos");
	});
});
