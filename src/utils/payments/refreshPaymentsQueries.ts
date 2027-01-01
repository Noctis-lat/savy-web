import type { QueryClient } from "@tanstack/react-query";
import {
	dashboardKeys,
	recurringExpenseKeys,
	serviceKeys,
	subscriptionKeys,
} from "@/content/services";

/**
 * Invalidates every cache fed by a recurring expense (the unified "Pagos fijos" list, the
 * subscriptions and services lists and the dashboard summary). Call it in the `onSuccess` of
 * every subscription/service/recurring expense mutation: the three endpoints share one entity.
 */
export const refreshPaymentsQueries = (queryClient: QueryClient): Promise<void> =>
	Promise.all([
		queryClient.invalidateQueries({ queryKey: [recurringExpenseKeys.recurringExpenses] }),
		queryClient.invalidateQueries({ queryKey: [subscriptionKeys.subscriptions] }),
		queryClient.invalidateQueries({ queryKey: [serviceKeys.services] }),
		queryClient.invalidateQueries({ queryKey: [dashboardKeys.dashboardSummary] }),
	]).then(() => undefined);
