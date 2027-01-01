/** Status filter of "Pagos fijos" (the API only filters one `isActive` value at a time). */
type PaymentsStatusFilter = "active" | "inactive" | "all";

/** Client-side sort of "Pagos fijos" (`nextCharge` is client-only: the API cannot sort by it). */
type PaymentsSortBy = "nextCharge" | "name" | "amount" | "createdAt";

/** Filters state of "Pagos fijos" (all applied client-side). */
type PaymentsFilters = {
	status: PaymentsStatusFilter;
	frequency: RecurringExpenseFrequency | undefined;
	sortBy: PaymentsSortBy;
	order: "asc" | "desc";
};

/** Nearest upcoming charge among the active fixed payments. */
type NextPaymentCharge = {
	recurringExpense: RecurringExpense;
	date: Date;
	/** Other active items charged the same day ("Netflix y 1 más"). */
	sameDayCount: number;
};
