import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useQueryAllRecurringExpenses } from "@/hooks/payments/useQueryAllRecurringExpenses";
import { recurringExpenseService } from "@/services/recurring-expenses";
import { buildPayment } from "../../utils/payments/paymentFixture";

vi.mock("@/services/recurring-expenses", () => ({
	recurringExpenseService: { getRecurringExpenses: vi.fn() },
}));

const buildPage = (data: RecurringExpense[], page: number, totalPages: number) => ({
	data,
	info: { total: 0, totalEstimated: 0 },
	page,
	perPage: 100,
	total: data.length,
	totalPages,
});

const renderAllRecurringExpenses = (isActive: boolean, enabled?: boolean) => {
	const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	const wrapper = ({ children }: { children: React.ReactNode }) => (
		<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
	);
	return renderHook(() => useQueryAllRecurringExpenses(isActive, enabled), { wrapper });
};

describe("useQueryAllRecurringExpenses", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("merges every page of every type with the isActive param", async () => {
		vi.mocked(recurringExpenseService.getRecurringExpenses).mockImplementation(async (params) => {
			const page = params?.page ?? 1;
			return buildPage([buildPayment({ id: `payment-${page}` })], page, 3);
		});

		const { result } = renderAllRecurringExpenses(true);

		await waitFor(() => expect(result.current.recurringExpenses).toHaveLength(3));
		expect(result.current.recurringExpenses?.map((payment) => payment.id)).toEqual([
			"payment-1",
			"payment-2",
			"payment-3",
		]);
		expect(recurringExpenseService.getRecurringExpenses).toHaveBeenCalledTimes(3);
		for (const page of [1, 2, 3]) {
			expect(recurringExpenseService.getRecurringExpenses).toHaveBeenCalledWith({
				isActive: true,
				perPage: 100,
				page,
			});
		}
	});

	it("does not fetch when disabled", () => {
		renderAllRecurringExpenses(false, false);

		expect(recurringExpenseService.getRecurringExpenses).not.toHaveBeenCalled();
	});

	it("exposes the error state", async () => {
		vi.mocked(recurringExpenseService.getRecurringExpenses).mockRejectedValue(new Error("boom"));

		const { result } = renderAllRecurringExpenses(false);

		await waitFor(() => expect(result.current.isError).toBe(true));
	});
});
