import { useQuery } from "@tanstack/react-query";
import { creditCardKeys } from "@/content/services";
import { creditCardService } from "@/services/credit-cards";

type useQueryCreditLimitHistoryReturn = {
	creditLimitHistory: CreditLimitChange[] | undefined;
	isLoading: boolean;
	isError: boolean;
};

export const useQueryCreditLimitHistory = (id?: string): useQueryCreditLimitHistoryReturn => {
	const creditLimitHistoryQuery = useQuery({
		queryKey: [creditCardKeys.creditLimitHistory, id],
		queryFn: () => creditCardService.getCreditLimitHistory(id as string),
		enabled: id !== undefined,
		staleTime: 1000 * 60 * 15,
		gcTime: 1000 * 60 * 20,
	});

	return {
		creditLimitHistory: creditLimitHistoryQuery.data,
		isLoading: creditLimitHistoryQuery.isLoading,
		isError: creditLimitHistoryQuery.isError,
	};
};
