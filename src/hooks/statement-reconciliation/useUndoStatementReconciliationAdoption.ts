import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { cardStatementKeys, creditCardKeys, statementReconciliationKeys } from "@/content/services";
import { statementReconciliationService } from "@/services/statement-reconciliation";
import { apiErrorToast } from "@/utils/errors/apiErrorToast";

export const useUndoStatementReconciliationAdoption = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (statementId: string) =>
			statementReconciliationService.undoStatementReconciliationAdoption(statementId),
		onSuccess: () => {
			toast.success("Adopción de cifras deshecha.");
			queryClient.invalidateQueries({
				queryKey: [statementReconciliationKeys.statementReconciliation],
			});
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatements] });
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatement] });
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatementTransactions] });
			queryClient.invalidateQueries({ queryKey: [creditCardKeys.creditCards] });
			queryClient.invalidateQueries({ queryKey: [creditCardKeys.creditCard] });
		},
		onError: (error: unknown) => {
			apiErrorToast(error, "Error al deshacer la adopción de cifras");
		},
	});
};
