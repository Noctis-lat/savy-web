import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
	accountKeys,
	cardStatementKeys,
	creditCardKeys,
	dashboardKeys,
	transactionKeys,
} from "@/content/services";
import { creditBalanceService } from "@/services/credit-balance";
import { apiErrorToast } from "@/utils/errors/apiErrorToast";

export const useRefundCreditBalance = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({
			creditCardId,
			payload,
		}: {
			creditCardId: string;
			payload: RefundCreditBalancePayload;
		}) => creditBalanceService.refundCreditBalance(creditCardId, payload),
		onSuccess: () => {
			toast.success("Saldo a favor devuelto.");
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
			apiErrorToast(error, "Error al devolver el saldo a favor");
		},
	});
};
