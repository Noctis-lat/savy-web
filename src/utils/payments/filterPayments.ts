import { normalizeSearchText } from "@/utils/strings/normalizeSearchText";

type FilterPaymentsOptions = {
	type: RecurringExpenseType | undefined;
	frequency: RecurringExpenseFrequency | undefined;
	searchQuery: string;
};

/**
 * Client-side filters of "Pagos fijos": type chip, frequency (the API has no frequency filter)
 * and an accent-insensitive name search.
 */
export const filterPayments = (
	recurringExpenses: RecurringExpense[],
	{ type, frequency, searchQuery }: FilterPaymentsOptions,
): RecurringExpense[] => {
	const query = normalizeSearchText(searchQuery);

	return recurringExpenses.filter(
		(recurringExpense) =>
			(!type || recurringExpense.type === type) &&
			(!frequency || recurringExpense.frequency === frequency) &&
			(!query || normalizeSearchText(recurringExpense.name).includes(query)),
	);
};
