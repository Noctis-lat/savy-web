import { useMutation, useQueryClient } from "@tanstack/react-query";
import { subscriptionService } from "@/services/subscriptions";
import { apiErrorToast } from "@/utils/errors/apiErrorToast";
import { refreshPaymentsQueries } from "@/utils/payments/refreshPaymentsQueries";

export const useActivateSubscription = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (id: string) => subscriptionService.activateSubscription(id),
		onSuccess: () => {
			void refreshPaymentsQueries(queryClient);
		},
		onError: (error: unknown) => {
			apiErrorToast(error, "Error al reactivar la suscripción");
		},
	});
};
