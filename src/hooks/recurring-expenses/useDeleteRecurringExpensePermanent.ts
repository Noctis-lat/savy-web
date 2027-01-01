import { useMutation, useQueryClient } from "@tanstack/react-query";
import { recurringExpenseService } from "@/services/recurring-expenses";
import { apiErrorToast } from "@/utils/errors/apiErrorToast";
import { refreshPaymentsQueries } from "@/utils/payments/refreshPaymentsQueries";

export const useDeleteRecurringExpensePermanent = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (id: string) => recurringExpenseService.deleteRecurringExpensePermanent(id),
		onSuccess: () => {
			void refreshPaymentsQueries(queryClient);
		},
		onError: (error: unknown) => {
			apiErrorToast(error, "Error al eliminar permanentemente el gasto recurrente");
		},
	});
};
