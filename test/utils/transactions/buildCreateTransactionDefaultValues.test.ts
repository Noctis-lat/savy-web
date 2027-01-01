import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { buildCreateTransactionDefaultValues } from "@/utils/transactions/buildCreateTransactionDefaultValues";

const ORIGINAL_TZ = process.env.TZ;

describe("buildCreateTransactionDefaultValues", () => {
	beforeAll(() => {
		process.env.TZ = "America/Mexico_City";
	});

	afterAll(() => {
		process.env.TZ = ORIGINAL_TZ;
	});

	it("proposes the local day in the evening instead of the next UTC day", () => {
		// 2026-01-15 20:00 in Mexico City (UTC-6) is already 2026-01-16 in UTC.
		const eveningInMexico = new Date("2026-01-16T02:00:00.000Z");

		const defaultValues = buildCreateTransactionDefaultValues(undefined, eveningInMexico);

		expect(defaultValues.date).toBe("2026-01-15");
	});

	it("proposes the same day in the morning", () => {
		const morningInMexico = new Date("2026-01-15T15:00:00.000Z");

		const defaultValues = buildCreateTransactionDefaultValues(undefined, morningInMexico);

		expect(defaultValues.date).toBe("2026-01-15");
	});

	it("keeps the preselected account or falls back to an empty string", () => {
		expect(buildCreateTransactionDefaultValues("account-1").accountId).toBe("account-1");
		expect(buildCreateTransactionDefaultValues().accountId).toBe("");
	});

	it("starts as an expense with no amount or optional fields", () => {
		const defaultValues = buildCreateTransactionDefaultValues();

		expect(defaultValues).toMatchObject({
			type: "EXPENSE",
			amount: 0,
			destinationAccountId: undefined,
			categoryId: undefined,
			description: undefined,
			note: undefined,
		});
	});
});
