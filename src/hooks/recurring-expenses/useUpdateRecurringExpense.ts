import { useMutation, useQueryClient } from "@tanstack/react-query";
import { recurringExpenseService } from "@/services/recurring-expenses";
import { apiErrorToast } from "@/utils/errors/apiErrorToast";
import { refreshPaymentsQueries } from "@/utils/payments/refreshPaymentsQueries";

export const useUpdateRecurringExpense = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id, payload }: { id: string; payload: UpdateRecurringExpensePayload }) =>
			recurringExpenseService.updateRecurringExpense(id, payload),
		onSuccess: () => {
			void refreshPaymentsQueries(queryClient);
		},
		onError: (error: unknown) => {
			apiErrorToast(error, "Error al actualizar el gasto recurrente");
		},
	});
};
