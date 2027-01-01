import { useQuery } from "@tanstack/react-query";
import { PAYMENTS_PAGE_SIZE } from "@/content/payments/paymentsFiltersContent";
import { recurringExpenseKeys } from "@/content/services";
import { recurringExpenseService } from "@/services/recurring-expenses";

type UseQueryAllRecurringExpensesReturn = {
	recurringExpenses: RecurringExpense[] | undefined;
	isLoading: boolean;
	isError: boolean;
	refetch: () => void;
};

const fetchAllRecurringExpenses = async (isActive: boolean): Promise<RecurringExpense[]> => {
	const params: RecurringExpenseParams = { isActive, perPage: PAYMENTS_PAGE_SIZE };
	const firstPage = await recurringExpenseService.getRecurringExpenses({ ...params, page: 1 });

	const nextPages = await Promise.all(
		Array.from({ length: Math.max(0, firstPage.totalPages - 1) }, (_, index) =>
			recurringExpenseService.getRecurringExpenses({ ...params, page: index + 2 }),
		),
	);

	return [firstPage, ...nextPages].flatMap((page) => page.data);
};

/**
 * Every recurring expense of every type (no `type` param) with one `isActive` value, paging
 * through all API pages (perPage max 100) so "Pagos fijos" can filter and sort client-side (the
 * API has no next-charge sort nor frequency filter). Same key prefix as `useQueryRecurringExpenses`,
 * so the recurring expense mutations invalidate it too.
 */
export const useQueryAllRecurringExpenses = (
	isActive: boolean,
	enabled = true,
): UseQueryAllRecurringExpensesReturn => {
	const allRecurringExpensesQuery = useQuery({
		queryKey: [recurringExpenseKeys.recurringExpenses, { isActive, allPages: true }],
		queryFn: () => fetchAllRecurringExpenses(isActive),
		enabled,
		staleTime: 1000 * 60 * 15,
		gcTime: 1000 * 60 * 20,
	});

	return {
		recurringExpenses: allRecurringExpensesQuery.data,
		isLoading: allRecurringExpensesQuery.isLoading,
		isError: allRecurringExpensesQuery.isError,
		refetch: () => {
			void allRecurringExpensesQuery.refetch();
		},
	};
};
