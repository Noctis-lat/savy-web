/**
 * Builds the params for the KPI (`info=true`) request from the list params.
 * Forwards only the filters so the KPIs match the list, and requests a single
 * row so pagination and sorting never create a new KPI query.
 */
export const toTransactionsInfoParams = (params: TransactionParams): TransactionParams => {
	return {
		accountId: params.accountId,
		bankId: params.bankId,
		type: params.type,
		categoryId: params.categoryId,
		search: params.search,
		period: params.period,
		from: params.from,
		to: params.to,
		info: true,
		page: 1,
		limit: 1,
	};
};
