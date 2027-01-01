import { create } from "zustand";
import { PAYMENTS_DEFAULT_FILTERS } from "@/content/payments/paymentsFiltersContent";

type PaymentsController = {
	/** Client-side search by name (accent-insensitive). */
	searchQuery: string;
	paymentsFilters: PaymentsFilters;

	setSearchQuery: (searchQuery: string) => void;
	setStatus: (status: PaymentsStatusFilter) => void;
	setFrequency: (frequency: RecurringExpenseFrequency | undefined) => void;
	setSortBy: (sortBy: PaymentsSortBy) => void;
	setOrder: (order: "asc" | "desc") => void;
	setPaymentsFilters: (paymentsFilters: PaymentsFilters) => void;
	resetFilters: () => void;
};

/**
 * UI state of the unified "Pagos fijos" view (everything filters client-side). The selected
 * type is not stored here: the screen derives it from the route and passes it to `usePayments`.
 */
export const usePaymentsController = create<PaymentsController>()((set) => ({
	searchQuery: "",
	paymentsFilters: { ...PAYMENTS_DEFAULT_FILTERS },

	setSearchQuery: (searchQuery) => {
		set({ searchQuery });
	},

	setStatus: (status) => {
		set((state) => ({ paymentsFilters: { ...state.paymentsFilters, status } }));
	},

	setFrequency: (frequency) => {
		set((state) => ({ paymentsFilters: { ...state.paymentsFilters, frequency } }));
	},

	setSortBy: (sortBy) => {
		set((state) => ({ paymentsFilters: { ...state.paymentsFilters, sortBy } }));
	},

	setOrder: (order) => {
		set((state) => ({ paymentsFilters: { ...state.paymentsFilters, order } }));
	},

	setPaymentsFilters: (paymentsFilters) => {
		set({ paymentsFilters });
	},

	resetFilters: () => {
		set({ paymentsFilters: { ...PAYMENTS_DEFAULT_FILTERS }, searchQuery: "" });
	},
}));

/** Count of filters that differ from the defaults (filter button badge). */
export const selectActivePaymentsFilterCount = (state: PaymentsController): number => {
	const { status, frequency, sortBy, order } = state.paymentsFilters;
	let count = 0;
	if (status !== PAYMENTS_DEFAULT_FILTERS.status) count += 1;
	if (frequency !== PAYMENTS_DEFAULT_FILTERS.frequency) count += 1;
	if (sortBy !== PAYMENTS_DEFAULT_FILTERS.sortBy || order !== PAYMENTS_DEFAULT_FILTERS.order) {
		count += 1;
	}
	return count;
};
