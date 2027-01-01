import { useMutation, useQueryClient } from "@tanstack/react-query";
import { serviceService } from "@/services/services";
import { apiErrorToast } from "@/utils/errors/apiErrorToast";
import { refreshPaymentsQueries } from "@/utils/payments/refreshPaymentsQueries";

export const useCreateService = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (payload: CreateServicePayload) => serviceService.createService(payload),
		onSuccess: () => {
			void refreshPaymentsQueries(queryClient);
		},
		onError: (error: unknown) => {
			apiErrorToast(error, "Error al crear el servicio");
		},
	});
};
