import { httpClient, unwrap } from "../http-client";

export const creditBalanceService: CreditBalanceService = {
	refundCreditBalance: async (
		creditCardId: string,
		payload: RefundCreditBalancePayload,
	): Promise<RefundCreditBalanceResponse> => {
		const response = await httpClient.post<APIResponse<RefundCreditBalanceResponse>>(
			`/credit-cards/${creditCardId}/credit-balance/refund`,
			payload,
		);
		return unwrap<RefundCreditBalanceResponse>(response);
	},
};
