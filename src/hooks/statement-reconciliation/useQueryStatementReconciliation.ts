import { useQuery } from "@tanstack/react-query";
import { statementReconciliationKeys } from "@/content/services";
import { statementReconciliationService } from "@/services/statement-reconciliation";

type useQueryStatementReconciliationReturn = {
	statementReconciliation: StatementReconciliation | undefined;
	isLoading: boolean;
	isError: boolean;
};

/** A 404 means the statement has no reconciliation yet, so it is not toasted nor retried. */
export const useQueryStatementReconciliation = (
	statementId?: string,
): useQueryStatementReconciliationReturn => {
	const statementReconciliationQuery = useQuery({
		queryKey: [statementReconciliationKeys.statementReconciliation, statementId],
		queryFn: () => statementReconciliationService.getStatementReconciliation(statementId as string),
		enabled: statementId !== undefined,
		retry: false,
		meta: { suppressToast: true },
		staleTime: 1000 * 60 * 15,
		gcTime: 1000 * 60 * 20,
	});

	return {
		statementReconciliation: statementReconciliationQuery.data,
		isLoading: statementReconciliationQuery.isLoading,
		isError: statementReconciliationQuery.isError,
	};
};
