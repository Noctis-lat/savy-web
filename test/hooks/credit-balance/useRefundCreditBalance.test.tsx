import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type React from "react";
import { toast } from "sonner";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
	accountKeys,
	cardStatementKeys,
	creditCardKeys,
	dashboardKeys,
	transactionKeys,
} from "@/content/services";
import { useRefundCreditBalance } from "@/hooks/credit-balance/useRefundCreditBalance";
import { creditBalanceService } from "@/services/credit-balance";

vi.mock("@/services/credit-balance", () => ({
	creditBalanceService: { refundCreditBalance: vi.fn() },
}));
vi.mock("sonner", () => ({ toast: { error: vi.fn(), success: vi.fn() } }));

const INVALIDATED_KEYS = [
	creditCardKeys.creditCards,
	creditCardKeys.creditCard,
	cardStatementKeys.cardStatements,
	cardStatementKeys.cardStatement,
	cardStatementKeys.cardStatementTransactions,
	transactionKeys.transactions,
	accountKeys.accounts,
	dashboardKeys.dashboardSummary,
];

const PAYLOAD: RefundCreditBalancePayload = {
	amount: 30000,
	destinationAccountId: "debit-account-1",
};

const renderRefundHook = () => {
	const queryClient = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
	const invalidateQueriesSpy = vi.spyOn(queryClient, "invalidateQueries");
	const wrapper = ({ children }: { children: React.ReactNode }) => (
		<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
	);
	const { result } = renderHook(() => useRefundCreditBalance(), { wrapper });
	return { result, invalidateQueriesSpy };
};

describe("useRefundCreditBalance", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("refunds the credit balance and invalidates every affected query", async () => {
		vi.mocked(creditBalanceService.refundCreditBalance).mockResolvedValue({
			transaction: {
				id: "transaction-1",
				accountId: "credit-account-1",
				destinationAccountId: "debit-account-1",
				type: "TRANSFER",
				amount: 30000,
				description: null,
				date: "2026-12-26T12:00:00.000Z",
				createdAt: "2026-12-26T12:00:00.000Z",
			},
			card: {
				id: "card-1",
				currentBalance: 0,
				debt: 0,
				creditBalance: 0,
				availableCredit: 1000000,
			},
		});
		const { result, invalidateQueriesSpy } = renderRefundHook();

		act(() => {
			result.current.mutate({ creditCardId: "card-1", payload: PAYLOAD });
		});

		await waitFor(() => expect(result.current.isSuccess).toBe(true));
		expect(creditBalanceService.refundCreditBalance).toHaveBeenCalledWith("card-1", PAYLOAD);
		expect(toast.success).toHaveBeenCalledWith("Saldo a favor devuelto.");
		for (const queryKey of INVALIDATED_KEYS) {
			expect(invalidateQueriesSpy).toHaveBeenCalledWith({ queryKey: [queryKey] });
		}
		expect(invalidateQueriesSpy).toHaveBeenCalledTimes(INVALIDATED_KEYS.length);
	});

	it("toasts the fallback message when the refund fails", async () => {
		vi.mocked(creditBalanceService.refundCreditBalance).mockRejectedValue("network down");
		const { result, invalidateQueriesSpy } = renderRefundHook();

		act(() => {
			result.current.mutate({ creditCardId: "card-1", payload: PAYLOAD });
		});

		await waitFor(() => expect(result.current.isError).toBe(true));
		expect(toast.error).toHaveBeenCalledWith("Error al devolver el saldo a favor");
		expect(invalidateQueriesSpy).not.toHaveBeenCalled();
	});
});
