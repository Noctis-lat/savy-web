import type React from "react";
import { ScaleFadeIn } from "@/components/design-system/patterns/animations/scale-fade-in";
import { CashFlowKpiCardMobile } from "@/components/transactions/cash-flow-kpi-card-mobile";
import { CashFlowKpis } from "@/components/transactions/cash-flow-kpis";
import { CreateTransaction } from "@/components/transactions/create-transaction";
import {
	EMPTY_TRANSACTIONS_INFO,
	REGISTER_MOVEMENT_LABEL,
} from "@/content/transactions/cashFlowContent";
import { useQueryTransactions } from "@/hooks/transactions/useQueryTransactions";
import { useTransactionsController } from "@/storage/transactions/transactionsController";
import { getCashFlowPeriodContext } from "@/utils/transactions/getCashFlowPeriodContext";
import { toTransactionsInfoParams } from "@/utils/transactions/toTransactionsInfoParams";
import { TransactionsHeaderSkeleton } from "./components/transactions-header-skeleton";

export const TransactionsHeader = (): React.ReactElement => {
	const transactionsFilters = useTransactionsController((state) => state.transactionsFilters);
	const { transactionsInfo, total, isLoading } = useQueryTransactions(
		toTransactionsInfoParams(transactionsFilters),
	);

	if (isLoading) return <TransactionsHeaderSkeleton />;

	const info = transactionsInfo ?? EMPTY_TRANSACTIONS_INFO;
	const movementsTotal = total ?? 0;
	const showEmptyState = transactionsInfo !== undefined;
	const context = getCashFlowPeriodContext({
		period: transactionsFilters.period,
		from: transactionsFilters.from,
		to: transactionsFilters.to,
		comparison: info.comparison,
		now: new Date(),
	});

	const registerMovementAction = (
		<CreateTransaction
			trigger={
				<button
					type="button"
					className="cursor-pointer font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
				>
					{REGISTER_MOVEMENT_LABEL}
				</button>
			}
		/>
	);

	return (
		<>
			<ScaleFadeIn className="hidden sm:block">
				<CashFlowKpis
					info={info}
					total={movementsTotal}
					context={context}
					emptyAction={registerMovementAction}
					showEmptyState={showEmptyState}
				/>
			</ScaleFadeIn>

			<ScaleFadeIn className="sm:hidden">
				<CashFlowKpiCardMobile
					info={info}
					total={movementsTotal}
					context={context}
					emptyAction={registerMovementAction}
					showEmptyState={showEmptyState}
				/>
			</ScaleFadeIn>
		</>
	);
};
