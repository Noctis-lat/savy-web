import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { usePayments } from "@/hooks/payments/usePayments";
import { recurringExpenseService } from "@/services/recurring-expenses";
import { usePaymentsController } from "@/storage/payments/paymentsController";
import { buildPayment } from "../../utils/payments/paymentFixture";

vi.mock("@/services/recurring-expenses", () => ({
	recurringExpenseService: { getRecurringExpenses: vi.fn() },
}));

const netflix = buildPayment({ id: "netflix", name: "Netflix", billingDays: [20], amount: 20000 });
const luz = buildPayment({
	id: "luz",
	name: "Luz",
	type: "SERVICE",
	frequency: "BIWEEKLY",
	billingDays: [5, 20],
	amount: 50000,
});
const renta = buildPayment({
	id: "renta",
	name: "Renta",
	type: "UNCLASSIFIED",
	billingDays: [1],
	amount: 1000000,
});
const gimnasio = buildPayment({
	id: "gimnasio",
	name: "Gimnasio",
	type: "UNCLASSIFIED",
	isActive: false,
	billingDays: [2],
});

const mockService = (): void => {
	vi.mocked(recurringExpenseService.getRecurringExpenses).mockImplementation(async (params) => {
		const data = params?.isActive ? [netflix, luz, renta] : [gimnasio];
		return {
			data: params?.perPage === 1 ? data.slice(0, 1) : data,
			info: { total: data.length, totalEstimated: 0 },
			page: 1,
			perPage: params?.perPage ?? 100,
			total: data.length,
			totalPages: 1,
		};
	});
};

const renderPayments = (selectedType?: RecurringExpenseType) => {
	const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	const wrapper = ({ children }: { children: React.ReactNode }) => (
		<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
	);
	return renderHook(() => usePayments(selectedType), { wrapper });
};

const toIds = (payments: RecurringExpense[]): string[] => payments.map((payment) => payment.id);

describe("usePayments", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.useFakeTimers({ toFake: ["Date"] });
		vi.setSystemTime(new Date(2026, 11, 10, 12));
		usePaymentsController.getState().resetFilters();
		mockService();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it("sorts the active payments by next charge by default", async () => {
		const { result } = renderPayments();

		await waitFor(() => expect(result.current.isLoading).toBe(false));
		// Dec 10 → luz Dec 20 (BIWEEKLY 5/20), netflix Dec 20, renta Jan 1.
		expect(toIds(result.current.visiblePayments)).toEqual(["netflix", "luz", "renta"]);
		expect(result.current.nextCharge?.date).toEqual(new Date(2026, 11, 20));
		expect(result.current.nextCharge?.sameDayCount).toBe(1);
		expect(result.current.hasAnyPayment).toBe(true);
		expect(result.current.today).toEqual(new Date(2026, 11, 10));
	});

	it("keeps only the selected type in the visible list but every type in the summary", async () => {
		const { result } = renderPayments("UNCLASSIFIED");

		await waitFor(() => expect(result.current.isLoading).toBe(false));
		expect(toIds(result.current.visiblePayments)).toEqual(["renta"]);
		expect(toIds(result.current.activePayments)).toEqual(["netflix", "luz", "renta"]);
		expect(result.current.monthlyByType).toEqual({
			SUBSCRIPTION: 20000,
			SERVICE: 100000,
			UNCLASSIFIED: 1000000,
		});
	});

	it("loads the inactive payments only when the status filter asks for them", async () => {
		const { result } = renderPayments("UNCLASSIFIED");
		await waitFor(() => expect(result.current.isLoading).toBe(false));
		expect(recurringExpenseService.getRecurringExpenses).not.toHaveBeenCalledWith(
			expect.objectContaining({ isActive: false, perPage: 100 }),
		);

		act(() => {
			usePaymentsController.getState().setStatus("all");
		});

		await waitFor(() =>
			expect(toIds(result.current.visiblePayments)).toEqual(["renta", "gimnasio"]),
		);
	});

	it("applies search and sort from the controller", async () => {
		const { result } = renderPayments();
		await waitFor(() => expect(result.current.isLoading).toBe(false));

		act(() => {
			usePaymentsController.getState().setSortBy("amount");
			usePaymentsController.getState().setOrder("desc");
		});
		expect(toIds(result.current.visiblePayments)).toEqual(["renta", "luz", "netflix"]);

		act(() => {
			usePaymentsController.getState().setSearchQuery("LÚZ");
		});
		expect(toIds(result.current.visiblePayments)).toEqual(["luz"]);
	});
});
