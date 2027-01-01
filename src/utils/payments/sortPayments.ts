const compareValues = (previous: number | string, next: number | string): number => {
	if (typeof previous === "string" && typeof next === "string") {
		return previous.localeCompare(next, "es-MX", { sensitivity: "base" });
	}
	return Number(previous) - Number(next);
};

/**
 * Client-side sort of "Pagos fijos" (the API cannot sort by next charge). Items without a next
 * charge go last when sorting by next charge. `nextCharges` is the precomputed id → next charge map.
 */
export const sortPayments = (
	recurringExpenses: RecurringExpense[],
	sortBy: PaymentsSortBy,
	order: "asc" | "desc",
	nextCharges: Map<string, Date | undefined>,
): RecurringExpense[] => {
	const direction = order === "asc" ? 1 : -1;

	const getValue = (recurringExpense: RecurringExpense): number | string => {
		if (sortBy === "name") return recurringExpense.name;
		if (sortBy === "amount") return recurringExpense.amount;
		if (sortBy === "createdAt") return new Date(recurringExpense.createdAt).getTime();
		const nextCharge = nextCharges.get(recurringExpense.id);
		return nextCharge ? nextCharge.getTime() : Number.POSITIVE_INFINITY;
	};

	return recurringExpenses
		.map((recurringExpense) => ({ recurringExpense, value: getValue(recurringExpense) }))
		.sort((previous, next) => {
			if (previous.value === next.value) return 0;
			if (previous.value === Number.POSITIVE_INFINITY) return 1;
			if (next.value === Number.POSITIVE_INFINITY) return -1;
			return compareValues(previous.value, next.value) * direction;
		})
		.map(({ recurringExpense }) => recurringExpense);
};
