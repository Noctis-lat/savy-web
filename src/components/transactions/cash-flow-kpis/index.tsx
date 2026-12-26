import type React from "react";
import { CashFlowMetricCard } from "@/components/transactions/cash-flow-metric-card";
import { CashFlowNetCard } from "@/components/transactions/cash-flow-net-card";
import { CashFlowPeriodContext } from "@/components/transactions/cash-flow-period-context";
import { CASH_FLOW_SUMMARY_LABEL } from "@/content/transactions/cashFlowContent";
import { merge } from "@/utils/ui/mergeStyles";

type CashFlowKpisProps = {
	info: TransactionsInfo;
	total: number;
	context: CashFlowPeriodContext;
	/** Rendered next to the zero-state message (e.g. a "Registrar movimiento" trigger). */
	emptyAction?: React.ReactNode;
	/** Hides the zero-state message, e.g. when the totals could not be loaded. */
	showEmptyState?: boolean;
	className?: string;
};

export const CashFlowKpis = ({
	info,
	total,
	context,
	emptyAction,
	showEmptyState = true,
	className,
}: CashFlowKpisProps): React.ReactElement => {
	const isEmpty = total === 0;

	return (
		<section
			aria-label={CASH_FLOW_SUMMARY_LABEL}
			className={merge("flex flex-col gap-4", className)}
		>
			<CashFlowPeriodContext context={context} />

			<div className="grid grid-cols-4 items-stretch gap-4">
				<CashFlowNetCard
					className="col-span-2"
					info={info}
					total={total}
					context={context}
					emptyAction={emptyAction}
					showEmptyState={showEmptyState}
				/>
				<CashFlowMetricCard
					metric="income"
					info={info}
					isEmpty={isEmpty}
					context={context}
				/>
				<CashFlowMetricCard
					metric="expenses"
					info={info}
					isEmpty={isEmpty}
					context={context}
				/>
			</div>
		</section>
	);
};
