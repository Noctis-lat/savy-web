/**
 * Category type a transaction uses: income categories for incomes, expense categories for
 * expenses and payments. Transfers have no category.
 */
export const getTransactionCategoryType = (type: TransactionType): CategoryType =>
	type === "INCOME" ? "INCOME" : "EXPENSE";
