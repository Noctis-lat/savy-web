import { beforeEach, describe, expect, it, vi } from "vitest";
import { creditBalanceService } from "@/services/credit-balance";
import { httpClient } from "@/services/http-client";

vi.mock("@/services/http-client", async (importOriginal) => {
	const actual = await importOriginal<typeof import("@/services/http-client")>();
	return {
		...actual,
		httpClient: { get: vi.fn(), post: vi.fn(), put: vi.fn(), patch: vi.fn(), delete: vi.fn() },
	};
});

const REFUND_RESPONSE: RefundCreditBalanceResponse = {
	transaction: {
		id: "transaction-1",
		accountId: "credit-account-1",
		destinationAccountId: "debit-account-1",
		type: "TRANSFER",
		amount: 120050,
		description: "Credit balance refund",
		date: "2026-12-26T12:00:00.000Z",
		createdAt: "2026-12-26T12:00:00.000Z",
	},
	card: {
		id: "card-1",
		currentBalance: -30000,
		debt: 0,
		creditBalance: 30000,
		availableCredit: 1030000,
	},
};

describe("creditBalanceService", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("refunds the credit balance of a card to an account", async () => {
		const payload: RefundCreditBalancePayload = {
			amount: 120050,
			destinationAccountId: "debit-account-1",
			description: "Credit balance refund",
		};
		vi.mocked(httpClient.post).mockResolvedValue({
			data: { success: true, data: REFUND_RESPONSE },
		});

		const response = await creditBalanceService.refundCreditBalance("card-1", payload);

		expect(httpClient.post).toHaveBeenCalledWith(
			"/credit-cards/card-1/credit-balance/refund",
			payload,
		);
		expect(response).toEqual(REFUND_RESPONSE);
	});
});
