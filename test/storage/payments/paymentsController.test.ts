import { beforeEach, describe, expect, it } from "vitest";
import { PAYMENTS_DEFAULT_FILTERS } from "@/content/payments/paymentsFiltersContent";
import {
	selectActivePaymentsFilterCount,
	usePaymentsController,
} from "@/storage/payments/paymentsController";

describe("usePaymentsController", () => {
	beforeEach(() => {
		usePaymentsController.getState().resetFilters();
	});

	it("starts with active payments sorted by next charge", () => {
		expect(usePaymentsController.getState().paymentsFilters).toEqual(PAYMENTS_DEFAULT_FILTERS);
		expect(selectActivePaymentsFilterCount(usePaymentsController.getState())).toBe(0);
	});

	it("counts changed filters and resets them with the search", () => {
		const { setStatus, setFrequency, setSortBy, setOrder, setSearchQuery } =
			usePaymentsController.getState();
		setStatus("all");
		setFrequency("YEARLY");
		setSortBy("name");
		setOrder("desc");
		setSearchQuery("netflix");

		expect(selectActivePaymentsFilterCount(usePaymentsController.getState())).toBe(3);

		usePaymentsController.getState().resetFilters();

		expect(usePaymentsController.getState().paymentsFilters).toEqual(PAYMENTS_DEFAULT_FILTERS);
		expect(usePaymentsController.getState().searchQuery).toBe("");
	});
});
