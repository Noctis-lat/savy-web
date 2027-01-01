import type { CreateTransactionFormValues } from "@/schemas/transactions/createTransactionSchema";
import { toDateOnly } from "@/utils/formatters/formatDate";

/**
 * Builds the default values of the create-transaction form.
 * The date uses the user's local calendar day: `toISOString()` would be UTC and
 * propose tomorrow's date in the evening for users west of UTC.
 */
export const buildCreateTransactionDefaultValues = (
	accountId?: string,
	now: Date = new Date(),
): CreateTransactionFormValues => ({
	accountId: accountId || "",
	type: "EXPENSE",
	amount: 0,
	destinationAccountId: undefined,
	categoryId: undefined,
	description: undefined,
	note: undefined,
	date: toDateOnly(now),
});
