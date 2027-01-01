import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { cardStatementKeys, statementReconciliationKeys } from "@/content/services";
import { statementReconciliationService } from "@/services/statement-reconciliation";
import { apiErrorToast } from "@/utils/errors/apiErrorToast";

export const useDeleteStatementReconciliation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (statementId: string) =>
			statementReconciliationService.deleteStatementReconciliation(statementId),
		onSuccess: (_data, statementId) => {
			toast.success("Conciliación eliminada.");
			// The refetch answers 404 and an errored query keeps its last data, so reset it instead.
			queryClient.resetQueries({
				queryKey: [statementReconciliationKeys.statementReconciliation, statementId],
			});
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatements] });
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatement] });
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatementTransactions] });
		},
		onError: (error: unknown) => {
			apiErrorToast(error, "Error al eliminar la conciliación");
		},
	});
};
