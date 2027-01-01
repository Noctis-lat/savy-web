import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { cardStatementKeys, creditCardKeys, statementReconciliationKeys } from "@/content/services";
import { statementReconciliationService } from "@/services/statement-reconciliation";
import { apiErrorToast } from "@/utils/errors/apiErrorToast";

export const useAdoptStatementReconciliation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (statementId: string) =>
			statementReconciliationService.adoptStatementReconciliation(statementId),
		onSuccess: () => {
			toast.success("Cifras del banco adoptadas.");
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
			apiErrorToast(error, "Error al adoptar las cifras del banco");
		},
	});
};
