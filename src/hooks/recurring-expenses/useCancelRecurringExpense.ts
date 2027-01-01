import { useMutation, useQueryClient } from "@tanstack/react-query";
import { recurringExpenseService } from "@/services/recurring-expenses";
import { apiErrorToast } from "@/utils/errors/apiErrorToast";
import { refreshPaymentsQueries } from "@/utils/payments/refreshPaymentsQueries";

export const useCancelRecurringExpense = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (id: string) => recurringExpenseService.cancelRecurringExpense(id),
		onSuccess: () => {
			void refreshPaymentsQueries(queryClient);
		},
		onError: (error: unknown) => {
			apiErrorToast(error, "Error al cancelar el gasto recurrente");
		},
	});
};
