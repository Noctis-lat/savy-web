import { describe, expect, it } from "vitest";
import { getNextPaymentCharge } from "@/utils/payments/getNextPaymentCharge";
import { buildPayment } from "./paymentFixture";

describe("getNextPaymentCharge", () => {
	it("returns the nearest active charge and how many others share its day", () => {
		const netflix = buildPayment({ id: "netflix" });
		const spotify = buildPayment({ id: "spotify", name: "Spotify" });
		const rent = buildPayment({ id: "rent", name: "Renta" });
		const inactive = buildPayment({ id: "inactive", isActive: false });
		const nextCharges = new Map<string, Date | undefined>([
			["netflix", new Date(2027, 0, 15)],
			["spotify", new Date(2027, 0, 15)],
			["rent", new Date(2027, 0, 20)],
			["inactive", new Date(2027, 0, 2)],
		]);

		const nextCharge = getNextPaymentCharge([rent, netflix, spotify, inactive], nextCharges);

		expect(nextCharge?.recurringExpense.id).toBe("netflix");
		expect(nextCharge?.date).toEqual(new Date(2027, 0, 15));
		expect(nextCharge?.sameDayCount).toBe(1);
	});

	it("returns undefined when nothing has a next charge", () => {
		const netflix = buildPayment({ id: "netflix" });

		expect(getNextPaymentCharge([netflix], new Map([["netflix", undefined]]))).toBeUndefined();
	});
});
