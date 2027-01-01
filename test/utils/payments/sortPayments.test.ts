import { describe, expect, it } from "vitest";
import { sortPayments } from "@/utils/payments/sortPayments";
import { buildPayment } from "./paymentFixture";

const netflix = buildPayment({
	id: "netflix",
	name: "Netflix",
	amount: 22900,
	createdAt: "2026-03-01T00:00:00.000Z",
});
const aguila = buildPayment({
	id: "aguila",
	name: "Águila",
	amount: 50000,
	createdAt: "2026-01-01T00:00:00.000Z",
});
const renta = buildPayment({
	id: "renta",
	name: "renta",
	amount: 1000000,
	createdAt: "2026-02-01T00:00:00.000Z",
});
const payments = [netflix, aguila, renta];

const nextCharges = new Map<string, Date | undefined>([
	["netflix", new Date(2027, 0, 10)],
	["aguila", undefined],
	["renta", new Date(2027, 0, 5)],
]);

const toIds = (sorted: RecurringExpense[]): string[] => sorted.map((payment) => payment.id);

describe("sortPayments", () => {
	it("sorts by next charge with missing dates last in both directions", () => {
		expect(toIds(sortPayments(payments, "nextCharge", "asc", nextCharges))).toEqual([
			"renta",
			"netflix",
			"aguila",
		]);
		expect(toIds(sortPayments(payments, "nextCharge", "desc", nextCharges))).toEqual([
			"netflix",
			"renta",
			"aguila",
		]);
	});

	it("sorts by name ignoring case and accents", () => {
		expect(toIds(sortPayments(payments, "name", "asc", nextCharges))).toEqual([
			"aguila",
			"netflix",
			"renta",
		]);
	});

	it("sorts by amount", () => {
		expect(toIds(sortPayments(payments, "amount", "desc", nextCharges))).toEqual([
			"renta",
			"aguila",
			"netflix",
		]);
	});

	it("sorts by creation date", () => {
		expect(toIds(sortPayments(payments, "createdAt", "asc", nextCharges))).toEqual([
			"aguila",
			"renta",
			"netflix",
		]);
	});

	it("does not mutate the input", () => {
		sortPayments(payments, "amount", "asc", nextCharges);

		expect(toIds(payments)).toEqual(["netflix", "aguila", "renta"]);
	});
});
