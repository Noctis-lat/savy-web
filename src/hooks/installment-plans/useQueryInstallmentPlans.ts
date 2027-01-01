import { useQuery } from "@tanstack/react-query";
import { installmentPlanKeys } from "@/content/services";
import { installmentPlanService } from "@/services/installment-plans";

type useQueryInstallmentPlansReturn = {
	installmentPlans: InstallmentPlan[] | undefined;
	isLoading: boolean;
	isError: boolean;
};

export const useQueryInstallmentPlans = (creditCardId?: string): useQueryInstallmentPlansReturn => {
	const installmentPlansQuery = useQuery({
		queryKey: [installmentPlanKeys.installmentPlans, creditCardId],
		queryFn: () => installmentPlanService.getInstallmentPlans(creditCardId as string),
		enabled: creditCardId !== undefined,
		staleTime: 1000 * 60 * 15,
		gcTime: 1000 * 60 * 20,
	});

	return {
		installmentPlans: installmentPlansQuery.data,
		isLoading: installmentPlansQuery.isLoading,
		isError: installmentPlansQuery.isError,
	};
};
