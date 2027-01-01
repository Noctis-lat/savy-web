import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { cardStatementKeys, creditCardKeys, installmentPlanKeys } from "@/content/services";
import { installmentPlanService } from "@/services/installment-plans";
import { apiErrorToast } from "@/utils/errors/apiErrorToast";

export const useRequestInstallmentPlanPayoff = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ creditCardId, planId }: { creditCardId: string; planId: string }) =>
			installmentPlanService.requestInstallmentPlanPayoff(creditCardId, planId),
		onSuccess: () => {
			toast.success("Liquidación anticipada solicitada.");
			queryClient.invalidateQueries({ queryKey: [installmentPlanKeys.installmentPlans] });
			queryClient.invalidateQueries({ queryKey: [creditCardKeys.creditCards] });
			queryClient.invalidateQueries({ queryKey: [creditCardKeys.creditCard] });
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatements] });
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatement] });
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatementTransactions] });
		},
		onError: (error: unknown) => {
			apiErrorToast(error, "Error al solicitar la liquidación");
		},
	});
};
