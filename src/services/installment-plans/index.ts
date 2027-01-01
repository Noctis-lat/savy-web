import { httpClient, unwrap } from "../http-client";

export const installmentPlanService: InstallmentPlanService = {
	/** Returns only the active plans of the card. */
	getInstallmentPlans: async (creditCardId: string): Promise<InstallmentPlan[]> => {
		const response = await httpClient.get<APIResponse<InstallmentPlan[]>>(
			`/credit-cards/${creditCardId}/installment-plans`,
		);
		return unwrap<InstallmentPlan[]>(response);
	},

	requestInstallmentPlanPayoff: async (
		creditCardId: string,
		planId: string,
	): Promise<InstallmentPlan> => {
		const response = await httpClient.patch<APIResponse<InstallmentPlan>>(
			`/credit-cards/${creditCardId}/installment-plans/${planId}/pay-off`,
		);
		return unwrap<InstallmentPlan>(response);
	},

	cancelInstallmentPlanPayoff: async (
		creditCardId: string,
		planId: string,
	): Promise<InstallmentPlan> => {
		const response = await httpClient.patch<APIResponse<InstallmentPlan>>(
			`/credit-cards/${creditCardId}/installment-plans/${planId}/cancel-pay-off`,
		);
		return unwrap<InstallmentPlan>(response);
	},

	createInstallmentPlanRefund: async (
		creditCardId: string,
		planId: string,
		payload: CreateInstallmentPlanRefundPayload,
	): Promise<CreateInstallmentPlanRefundResponse> => {
		const response = await httpClient.post<APIResponse<CreateInstallmentPlanRefundResponse>>(
			`/credit-cards/${creditCardId}/installment-plans/${planId}/refunds`,
			payload,
		);
		return unwrap<CreateInstallmentPlanRefundResponse>(response);
	},
};
