import type React from "react";
import { useCallback } from "react";
import { FilterSelect } from "@/components/design-system/patterns/filters/filter-select";
import { FilterSortSelect } from "@/components/design-system/patterns/filters/filter-sort-select";
import { FiltersWrapper } from "@/components/design-system/patterns/filters/filters-wrapper";
import { SearchInput } from "@/components/design-system/patterns/filters/search-input";
import {
	PAYMENTS_FREQUENCY_OPTIONS,
	PAYMENTS_SORT_OPTIONS,
	PAYMENTS_STATUS_OPTIONS,
} from "@/content/payments/paymentsFiltersContent";
import { usePayments } from "@/hooks/payments/usePayments";
import {
	selectActivePaymentsFilterCount,
	usePaymentsController,
} from "@/storage/payments/paymentsController";

/** Client-side search and filters of every fixed payment. Hidden without any fixed payment. */
export const GeneralFilters = (): React.ReactElement | null => {
	const { hasAnyPayment, isLoading, isError } = usePayments();
	const searchQuery = usePaymentsController((state) => state.searchQuery);
	const paymentsFilters = usePaymentsController((state) => state.paymentsFilters);
	const activeFilterCount = usePaymentsController(selectActivePaymentsFilterCount);
	const setSearchQuery = usePaymentsController((state) => state.setSearchQuery);
	const setStatus = usePaymentsController((state) => state.setStatus);
	const setFrequency = usePaymentsController((state) => state.setFrequency);
	const setSortBy = usePaymentsController((state) => state.setSortBy);
	const setOrder = usePaymentsController((state) => state.setOrder);
	const resetFilters = usePaymentsController((state) => state.resetFilters);

	const handleSearchCommit = useCallback(
		(value: string | undefined): void => {
			setSearchQuery(value ?? "");
		},
		[setSearchQuery],
	);

	if (!isLoading && !isError && !hasAnyPayment) {
		return null;
	}

	const handleStatusChange = (value: string): void => {
		setStatus(value as PaymentsStatusFilter);
	};

	const handleFrequencyChange = (value: string): void => {
		setFrequency(value === "all" ? undefined : (value as RecurringExpenseFrequency));
	};

	const handleSortChange = (value: string): void => {
		setSortBy(value as PaymentsSortBy);
	};

	return (
		<div className="flex items-center gap-2">
			<SearchInput
				value={searchQuery || undefined}
				onCommit={handleSearchCommit}
				placeholder="Buscar pago fijo…"
				className="flex-1 sm:max-w-sm"
			/>
			<FiltersWrapper
				activeFilterCount={activeFilterCount}
				hasActiveFilters={activeFilterCount > 0}
				clearFilters={resetFilters}
				direction="right"
			>
				<div className="flex flex-col gap-2 sm:flex-row">
					<FilterSelect
						options={PAYMENTS_STATUS_OPTIONS}
						value={paymentsFilters.status}
						onChange={handleStatusChange}
						inputClassName="min-w-32"
					/>
					<FilterSelect
						options={PAYMENTS_FREQUENCY_OPTIONS}
						value={paymentsFilters.frequency ?? "all"}
						onChange={handleFrequencyChange}
					/>
					<FilterSortSelect
						options={PAYMENTS_SORT_OPTIONS}
						sortValue={paymentsFilters.sortBy}
						order={paymentsFilters.order}
						onSortChange={handleSortChange}
						onOrderChange={setOrder}
					/>
				</div>
			</FiltersWrapper>
		</div>
	);
};
