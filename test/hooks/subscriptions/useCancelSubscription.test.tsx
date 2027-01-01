import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
	dashboardKeys,
	recurringExpenseKeys,
	serviceKeys,
	subscriptionKeys,
} from "@/content/services";
import { useCancelSubscription } from "@/hooks/subscriptions/useCancelSubscription";
import { subscriptionService } from "@/services/subscriptions";

vi.mock("@/services/subscriptions", () => ({
	subscriptionService: { cancelSubscription: vi.fn() },
}));
vi.mock("sonner", () => ({ toast: { error: vi.fn(), success: vi.fn() } }));

const renderCancelHook = () => {
	const queryClient = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
	const invalidateQueriesSpy = vi.spyOn(queryClient, "invalidateQueries");
	const wrapper = ({ children }: { children: React.ReactNode }) => (
		<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
	);
	const { result } = renderHook(() => useCancelSubscription(), { wrapper });
	return { result, invalidateQueriesSpy };
};

describe("useCancelSubscription", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("refreshes every fixed payment query after cancelling", async () => {
		vi.mocked(subscriptionService.cancelSubscription).mockResolvedValue(undefined);
		const { result, invalidateQueriesSpy } = renderCancelHook();

		act(() => {
			result.current.mutate("subscription-1");
		});

		await waitFor(() => expect(result.current.isSuccess).toBe(true));
		for (const key of [
			recurringExpenseKeys.recurringExpenses,
			subscriptionKeys.subscriptions,
			serviceKeys.services,
			dashboardKeys.dashboardSummary,
		]) {
			expect(invalidateQueriesSpy).toHaveBeenCalledWith({ queryKey: [key] });
		}
	});
});
