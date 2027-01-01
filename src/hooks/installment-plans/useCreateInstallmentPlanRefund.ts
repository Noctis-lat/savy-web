import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
	accountKeys,
	cardStatementKeys,
	creditCardKeys,
	dashboardKeys,
	installmentPlanKeys,
	transactionKeys,
} from "@/content/services";
import { installmentPlanService } from "@/services/installment-plans";
import { apiErrorToast } from "@/utils/errors/apiErrorToast";

export const useCreateInstallmentPlanRefund = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({
			creditCardId,
			planId,
			payload,
		}: {
			creditCardId: string;
			planId: string;
			payload: CreateInstallmentPlanRefundPayload;
		}) => installmentPlanService.createInstallmentPlanRefund(creditCardId, planId, payload),
		onSuccess: () => {
			toast.success("Devolución registrada.");
			queryClient.invalidateQueries({ queryKey: [installmentPlanKeys.installmentPlans] });
			queryClient.invalidateQueries({ queryKey: [creditCardKeys.creditCards] });
			queryClient.invalidateQueries({ queryKey: [creditCardKeys.creditCard] });
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatements] });
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatement] });
			queryClient.invalidateQueries({ queryKey: [cardStatementKeys.cardStatementTransactions] });
			queryClient.invalidateQueries({ queryKey: [transactionKeys.transactions] });
			queryClient.invalidateQueries({ queryKey: [accountKeys.accounts] });
			queryClient.invalidateQueries({ queryKey: [dashboardKeys.dashboardSummary] });
		},
		onError: (error: unknown) => {
			apiErrorToast(error, "Error al registrar la devolución");
		},
	});
};
