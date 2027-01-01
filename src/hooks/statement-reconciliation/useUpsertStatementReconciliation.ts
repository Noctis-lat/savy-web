import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { cardStatementKeys, statementReconciliationKeys } from "@/content/services";
import { statementReconciliationService } from "@/services/statement-reconciliation";
import { apiErrorToast } from "@/utils/errors/apiErrorToast";

export const useUpsertStatementReconciliation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({
			statementId,
			payload,
		}: {
			statementId: string;
			payload: UpsertStatementReconciliationPayload;
		}) => statementReconciliationService.upsertStatementReconciliation(statementId, payload),
		onSuccess: () => {
			toast.success("Conciliación guardada.");
			queryClient.invalidateQueries({
				queryKey: [statementReconciliationKeys.statementReconciliation],
			});
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatements] });
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatement] });
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatementTransactions] });
		},
		onError: (error: unknown) => {
			apiErrorToast(error, "Error al guardar la conciliación");
		},
	});
};
