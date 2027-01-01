import { httpClient, unwrap } from "../http-client";

export const statementReconciliationService: StatementReconciliationService = {
	/** Responds 404 when the statement has no reconciliation yet. */
	getStatementReconciliation: async (statementId: string): Promise<StatementReconciliation> => {
		const response = await httpClient.get<APIResponse<StatementReconciliation>>(
			`/card-statements/${statementId}/reconciliation`,
		);
		return unwrap<StatementReconciliation>(response);
	},

	upsertStatementReconciliation: async (
		statementId: string,
		payload: UpsertStatementReconciliationPayload,
	): Promise<StatementReconciliation> => {
		const response = await httpClient.put<APIResponse<StatementReconciliation>>(
			`/card-statements/${statementId}/reconciliation`,
			payload,
		);
		return unwrap<StatementReconciliation>(response);
	},

	adoptStatementReconciliation: async (statementId: string): Promise<StatementReconciliation> => {
		const response = await httpClient.post<APIResponse<StatementReconciliation>>(
			`/card-statements/${statementId}/reconciliation/adopt`,
		);
		return unwrap<StatementReconciliation>(response);
	},

	undoStatementReconciliationAdoption: async (
		statementId: string,
	): Promise<StatementReconciliation> => {
		const response = await httpClient.post<APIResponse<StatementReconciliation>>(
			`/card-statements/${statementId}/reconciliation/undo-adopt`,
		);
		return unwrap<StatementReconciliation>(response);
	},

	/** Responds 400 while the reconciliation is adopted. */
	deleteStatementReconciliation: async (statementId: string): Promise<void> => {
		await httpClient.delete(`/card-statements/${statementId}/reconciliation`);
	},
};
