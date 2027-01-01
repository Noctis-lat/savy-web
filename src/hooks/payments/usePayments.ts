import { useQueryClient } from "@tanstack/react-query";
import { parseISO } from "date-fns";
import { useMemo } from "react";
import { recurringExpenseKeys } from "@/content/services";
import { useQueryAllRecurringExpenses } from "@/hooks/payments/useQueryAllRecurringExpenses";
import { useQueryRecurringExpenses } from "@/hooks/recurring-expenses/useQueryRecurringExpenses";
import { useTodayKey } from "@/hooks/ui/useTodayKey";
import { usePaymentsController } from "@/storage/payments/paymentsController";
import { filterPayments } from "@/utils/payments/filterPayments";
import { getNextChargeDate } from "@/utils/payments/getNextChargeDate";
import { getNextPaymentCharge } from "@/utils/payments/getNextPaymentCharge";
import { getPaymentsMonthlyByType } from "@/utils/payments/getPaymentsMonthlyByType";
import { sortPayments } from "@/utils/payments/sortPayments";

const NO_PAYMENTS: RecurringExpense[] = [];

/** One-row inactive page: only its `total` is read (whether any inactive item exists). */
const INACTIVE_COUNT_PARAMS: RecurringExpenseParams = { isActive: false, perPage: 1 };

type UsePaymentsReturn = {
	/** Active items of every type (summary: what you pay each month). */
	activePayments: RecurringExpense[];
	/** Items of the status + frequency + search filters, every type (per-type counts). */
	matchingPayments: RecurringExpense[];
	/** `matchingPayments` of the selected type, sorted (list and next charge). */
	visiblePayments: RecurringExpense[];
	/** Recurring expense type received by the hook; undefined for every type. */
	selectedType: RecurringExpenseType | undefined;
	/** Monthly amount (cents, not rounded) of the active items of each type. */
	monthlyByType: Record<RecurringExpenseType, number>;
	/** Nearest upcoming charge among the active visible items. */
	nextCharge: NextPaymentCharge | undefined;
	/** False only without active AND inactive items (global empty state). */
	hasAnyPayment: boolean;
	/** Start of today (local); changes when the tab becomes visible on a new day. */
	today: Date;
	/** Next charge of every loaded item (id → date), computed once per item set and day. */
	nextCharges: Map<string, Date | undefined>;
	isLoading: boolean;
	isError: boolean;
	refetch: () => void;
};

/**
 * Data of the unified "Pagos fijos" view: all active items (every page), plus the inactive ones
 * when the status filter asks for them (otherwise a one-row count to know whether any exist).
 * Type (from the route), frequency, search and sort run client-side. Every section calls it;
 * React Query dedupes the requests.
 */
export const usePayments = (selectedType?: RecurringExpenseType): UsePaymentsReturn => {
	const paymentsFilters = usePaymentsController((state) => state.paymentsFilters);
	const searchQuery = usePaymentsController((state) => state.searchQuery);
	const { status, frequency, sortBy, order } = paymentsFilters;
	const includesInactive = status !== "active";

	const activeQuery = useQueryAllRecurringExpenses(true);
	const inactiveQuery = useQueryAllRecurringExpenses(false, includesInactive);
	const inactiveTotalQuery = useQueryRecurringExpenses(INACTIVE_COUNT_PARAMS);
	const queryClient = useQueryClient();

	const todayKey = useTodayKey();
	const today = useMemo<Date>(() => parseISO(todayKey), [todayKey]);
	const activePayments = activeQuery.recurringExpenses ?? NO_PAYMENTS;
	const inactivePayments = inactiveQuery.recurringExpenses ?? NO_PAYMENTS;

	const nextCharges = useMemo<Map<string, Date | undefined>>(
		() =>
			new Map(
				[...activePayments, ...inactivePayments].map((recurringExpense) => [
					recurringExpense.id,
					getNextChargeDate(recurringExpense, today),
				]),
			),
		[activePayments, inactivePayments, today],
	);

	const matchingPayments = useMemo<RecurringExpense[]>(() => {
		const statusPayments =
			status === "active"
				? activePayments
				: status === "inactive"
					? inactivePayments
					: [...activePayments, ...inactivePayments];

		return filterPayments(statusPayments, { type: undefined, frequency, searchQuery });
	}, [status, activePayments, inactivePayments, frequency, searchQuery]);

	const visiblePayments = useMemo<RecurringExpense[]>(
		() =>
			sortPayments(
				filterPayments(matchingPayments, {
					type: selectedType,
					frequency: undefined,
					searchQuery: "",
				}),
				sortBy,
				order,
				nextCharges,
			),
		[matchingPayments, selectedType, sortBy, order, nextCharges],
	);

	const monthlyByType = useMemo<Record<RecurringExpenseType, number>>(
		() => getPaymentsMonthlyByType(activePayments),
		[activePayments],
	);

	const nextCharge = useMemo<NextPaymentCharge | undefined>(
		() => getNextPaymentCharge(visiblePayments, nextCharges),
		[visiblePayments, nextCharges],
	);

	const isLoadingInactive = includesInactive && inactiveQuery.isLoading;

	return {
		activePayments,
		matchingPayments,
		visiblePayments,
		selectedType,
		monthlyByType,
		nextCharge,
		hasAnyPayment: activePayments.length > 0 || (inactiveTotalQuery.total ?? 0) > 0,
		today,
		nextCharges,
		isLoading: activeQuery.isLoading || isLoadingInactive || inactiveTotalQuery.isLoading,
		isError: activeQuery.isError || (includesInactive && inactiveQuery.isError),
		refetch: () => {
			activeQuery.refetch();
			if (includesInactive) inactiveQuery.refetch();
			// `useQueryRecurringExpenses` exposes no `refetch`: refetch its exact cache entry.
			void queryClient.refetchQueries({
				queryKey: [recurringExpenseKeys.recurringExpenses, INACTIVE_COUNT_PARAMS],
				exact: true,
			});
		},
	};
};
