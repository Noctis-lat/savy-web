import { useMutation, useQueryClient } from "@tanstack/react-query";
import { serviceService } from "@/services/services";
import { apiErrorToast } from "@/utils/errors/apiErrorToast";
import { refreshPaymentsQueries } from "@/utils/payments/refreshPaymentsQueries";

export const useActivateService = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (id: string) => serviceService.activateService(id),
		onSuccess: () => {
			void refreshPaymentsQueries(queryClient);
		},
		onError: (error: unknown) => {
			apiErrorToast(error, "Error al reactivar el servicio");
		},
	});
};
