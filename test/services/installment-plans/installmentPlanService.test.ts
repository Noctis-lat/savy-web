import { beforeEach, describe, expect, it, vi } from "vitest";
import { httpClient } from "@/services/http-client";
import { installmentPlanService } from "@/services/installment-plans";

vi.mock("@/services/http-client", async (importOriginal) => {
	const actual = await importOriginal<typeof import("@/services/http-client")>();
	return {
		...actual,
		httpClient: { get: vi.fn(), post: vi.fn(), put: vi.fn(), patch: vi.fn(), delete: vi.fn() },
	};
});

const PLAN: InstallmentPlan = {
	id: "plan-1",
	purchaseTransactionId: "transaction-1",
	description: "Laptop",
	purchaseDate: "2026-10-05T18:00:00.000Z",
	purchaseAmount: 1200000,
	type: "MSCI",
	amortization: "FRENCH",
	status: "ACTIVE",
	totalMonths: 12,
	billedInstallments: 3,
	remainingInstallments: 9,
	monthlyAmount: 113472,
	interestRate: 0.24,
	remainingPrincipal: 916142,
	payoffRequestedAt: null,
	refundedAmount: 0,
	cancelledAt: null,
};

const apiResponse = <T>(data: T) => ({ data: { success: true, data } });

describe("installmentPlanService", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("gets the installment plans of a card", async () => {
		vi.mocked(httpClient.get).mockResolvedValue(apiResponse([PLAN]));

		const installmentPlans = await installmentPlanService.getInstallmentPlans("card-1");

		expect(httpClient.get).toHaveBeenCalledWith("/credit-cards/card-1/installment-plans");
		expect(installmentPlans).toEqual([PLAN]);
	});

	it("requests the payoff of a plan", async () => {
		vi.mocked(httpClient.patch).mockResolvedValue(apiResponse(PLAN));

		const installmentPlan = await installmentPlanService.requestInstallmentPlanPayoff(
			"card-1",
			"plan-1",
		);

		expect(httpClient.patch).toHaveBeenCalledWith(
			"/credit-cards/card-1/installment-plans/plan-1/pay-off",
		);
		expect(installmentPlan).toEqual(PLAN);
	});

	it("cancels the payoff request of a plan", async () => {
		vi.mocked(httpClient.patch).mockResolvedValue(apiResponse(PLAN));

		const installmentPlan = await installmentPlanService.cancelInstallmentPlanPayoff(
			"card-1",
			"plan-1",
		);

		expect(httpClient.patch).toHaveBeenCalledWith(
			"/credit-cards/card-1/installment-plans/plan-1/cancel-pay-off",
		);
		expect(installmentPlan).toEqual(PLAN);
	});

	it("records a refund on a plan", async () => {
		const payload: CreateInstallmentPlanRefundPayload = {
			amount: 50000,
			date: "2026-11-03T12:00:00.000Z",
			description: "Laptop (refund)",
		};
		const refundResponse: CreateInstallmentPlanRefundResponse = {
			refund: {
				id: "refund-1",
				accountId: "account-1",
				type: "INCOME",
				amount: 50000,
				description: "Laptop (refund)",
				date: "2026-11-03T12:00:00.000Z",
				refundedPlanId: "plan-1",
				statementId: null,
				createdAt: "2026-11-03T12:00:00.000Z",
			},
			plan: { ...PLAN, refundedAmount: 50000 },
		};
		vi.mocked(httpClient.post).mockResolvedValue(apiResponse(refundResponse));

		const response = await installmentPlanService.createInstallmentPlanRefund(
			"card-1",
			"plan-1",
			payload,
		);

		expect(httpClient.post).toHaveBeenCalledWith(
			"/credit-cards/card-1/installment-plans/plan-1/refunds",
			payload,
		);
		expect(response).toEqual(refundResponse);
	});
});
