import { useMutation, useQueryClient } from "@tanstack/react-query";
import { recurringExpenseService } from "@/services/recurring-expenses";
import { apiErrorToast } from "@/utils/errors/apiErrorToast";
import { refreshPaymentsQueries } from "@/utils/payments/refreshPaymentsQueries";

export const useCreateRecurringExpense = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (payload: CreateRecurringExpensePayload) =>
			recurringExpenseService.createRecurringExpense(payload),
		onSuccess: () => {
			void refreshPaymentsQueries(queryClient);
		},
		onError: (error: unknown) => {
			apiErrorToast(error, "Error al crear el gasto recurrente");
		},
	});
};
