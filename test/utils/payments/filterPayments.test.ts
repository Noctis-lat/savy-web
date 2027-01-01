import { describe, expect, it } from "vitest";
import { filterPayments } from "@/utils/payments/filterPayments";
import { buildPayment } from "./paymentFixture";

const netflix = buildPayment({ id: "netflix", name: "Netflix", type: "SUBSCRIPTION" });
const luz = buildPayment({ id: "luz", name: "Luz CFE", type: "SERVICE", frequency: "BIWEEKLY" });
const colegiatura = buildPayment({
	id: "colegiatura",
	name: "Colegiatura Música",
	type: "UNCLASSIFIED",
	frequency: "YEARLY",
});
const payments = [netflix, luz, colegiatura];

const toIds = (filtered: RecurringExpense[]): string[] => filtered.map((payment) => payment.id);

describe("filterPayments", () => {
	it("keeps everything without filters", () => {
		expect(
			toIds(filterPayments(payments, { type: undefined, frequency: undefined, searchQuery: "" })),
		).toEqual(["netflix", "luz", "colegiatura"]);
	});

	it("filters by type", () => {
		expect(
			toIds(filterPayments(payments, { type: "SERVICE", frequency: undefined, searchQuery: "" })),
		).toEqual(["luz"]);
	});

	it("filters by frequency", () => {
		expect(
			toIds(filterPayments(payments, { type: undefined, frequency: "YEARLY", searchQuery: "" })),
		).toEqual(["colegiatura"]);
	});

	it("searches by name ignoring accents, case and surrounding spaces", () => {
		expect(
			toIds(
				filterPayments(payments, {
					type: undefined,
					frequency: undefined,
					searchQuery: " MUSICA ",
				}),
			),
		).toEqual(["colegiatura"]);
	});

	it("combines every filter", () => {
		expect(
			toIds(
				filterPayments(payments, {
					type: "SUBSCRIPTION",
					frequency: "MONTHLY",
					searchQuery: "luz",
				}),
			),
		).toEqual([]);
	});
});
