import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";
import {
	dashboardKeys,
	recurringExpenseKeys,
	serviceKeys,
	subscriptionKeys,
} from "@/content/services";
import { refreshPaymentsQueries } from "@/utils/payments/refreshPaymentsQueries";

describe("refreshPaymentsQueries", () => {
	it("invalidates every query fed by a recurring expense", async () => {
		const queryClient = new QueryClient();
		const invalidateQueriesSpy = vi.spyOn(queryClient, "invalidateQueries");

		await refreshPaymentsQueries(queryClient);

		const invalidatedKeys = invalidateQueriesSpy.mock.calls.map(([filters]) => filters?.queryKey);
		expect(invalidatedKeys).toEqual([
			[recurringExpenseKeys.recurringExpenses],
			[subscriptionKeys.subscriptions],
			[serviceKeys.services],
			[dashboardKeys.dashboardSummary],
		]);
	});
});
