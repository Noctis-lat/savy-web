import { beforeEach, describe, expect, it, vi } from "vitest";
import { creditCardService } from "@/services/credit-cards";
import { httpClient } from "@/services/http-client";

vi.mock("@/services/http-client", async (importOriginal) => {
	const actual = await importOriginal<typeof import("@/services/http-client")>();
	return {
		...actual,
		httpClient: { get: vi.fn(), post: vi.fn(), put: vi.fn(), patch: vi.fn(), delete: vi.fn() },
	};
});

const CREDIT_LIMIT_HISTORY: CreditLimitChange[] = [
	{ creditLimit: 1000000, effectiveAt: "2026-01-01T00:00:00.000Z" },
	{ creditLimit: 1500000, effectiveAt: "2026-06-15T00:00:00.000Z" },
];

describe("creditCardService", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("gets the credit limit history of a card", async () => {
		vi.mocked(httpClient.get).mockResolvedValue({
			data: { success: true, data: CREDIT_LIMIT_HISTORY },
		});

		const creditLimitHistory = await creditCardService.getCreditLimitHistory("card-1");

		expect(httpClient.get).toHaveBeenCalledWith("/credit-cards/card-1/credit-limit-history");
		expect(creditLimitHistory).toEqual(CREDIT_LIMIT_HISTORY);
	});
});
