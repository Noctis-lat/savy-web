import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { cardStatementKeys, creditCardKeys, installmentPlanKeys } from "@/content/services";
import { installmentPlanService } from "@/services/installment-plans";
import { apiErrorToast } from "@/utils/errors/apiErrorToast";

export const useCancelInstallmentPlanPayoff = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ creditCardId, planId }: { creditCardId: string; planId: string }) =>
			installmentPlanService.cancelInstallmentPlanPayoff(creditCardId, planId),
		onSuccess: () => {
			toast.success("Solicitud de liquidación cancelada.");
			queryClient.invalidateQueries({ queryKey: [installmentPlanKeys.installmentPlans] });
			queryClient.invalidateQueries({ queryKey: [creditCardKeys.creditCards] });
			queryClient.invalidateQueries({ queryKey: [creditCardKeys.creditCard] });
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatements] });
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatement] });
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatementTransactions] });
		},
		onError: (error: unknown) => {
			apiErrorToast(error, "Error al cancelar la solicitud de liquidación");
		},
	});
};
