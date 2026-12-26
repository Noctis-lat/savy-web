import { ArrowUpDown, Calendar } from "lucide-react";
import type React from "react";
import { GlassCard } from "@/components/design-system/patterns/glass-card";
import { CashFlowDeltaPill } from "@/components/transactions/cash-flow-delta-pill";
import { SpendRatioBar } from "@/components/transactions/spend-ratio-bar";
import {
	CASH_FLOW_METRIC_LABELS,
	EMPTY_PERIOD_MESSAGE,
} from "@/content/transactions/cashFlowContent";
import { formatSignedCurrency } from "@/utils/formatters/formatSignedCurrency";
import { formatMovementsCount } from "@/utils/transactions/formatMovementsCount";
import { getCashFlowMetricSnapshot } from "@/utils/transactions/getCashFlowMetricSnapshot";
import { getNetFlowDeltaDetail } from "@/utils/transactions/getNetFlowDeltaDetail";
import { isDayCashFlowContext } from "@/utils/transactions/isDayCashFlowContext";
import { merge } from "@/utils/ui/mergeStyles";
import { CashFlowMobileMetric } from "./components/cash-flow-mobile-metric";

type CashFlowKpiCardMobileProps = {
	info: TransactionsInfo;
	total: number;
	context: CashFlowPeriodContext;
	/** Rendered next to the zero-state message (e.g. a "Registrar movimiento" trigger). */
	emptyAction?: React.ReactNode;
	/** Hides the zero-state message, e.g. when the totals could not be loaded. */
	showEmptyState?: boolean;
	className?: string;
};

export const CashFlowKpiCardMobile = ({
	info,
	total,
	context,
	emptyAction,
	showEmptyState = true,
	className,
}: CashFlowKpiCardMobileProps): React.ReactElement => {
	const { current: netFlow, previous, delta } = getCashFlowMetricSnapshot(info, "netFlow");
	const isEmpty = total === 0;
	const isDayPeriod = isDayCashFlowContext(context);
	const deltaDetail =
		delta && previous !== undefined ? getNetFlowDeltaDetail(delta, context, previous) : undefined;
	const { comparison } = info;

	return (
		<GlassCard
			variant="light"
			className={merge("gap-2.5 p-4", className)}
		>
			<div className="flex items-center justify-between gap-2">
				<span className="min-w-0 truncate text-[13px] text-muted-foreground">
					{CASH_FLOW_METRIC_LABELS.netFlow} · {context.periodLabel}
				</span>
				<span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary tabular-nums">
					<ArrowUpDown
						aria-hidden="true"
						className="size-3"
					/>
					{formatMovementsCount(total)}
				</span>
			</div>

			<span
				className={merge(
					"text-[26px] leading-tight font-bold tracking-tight tabular-nums",
					isEmpty
						? "text-muted-foreground"
						: netFlow > 0
							? "text-primary"
							: netFlow < 0
								? "text-destructive"
								: "text-foreground",
				)}
			>
				{formatSignedCurrency(netFlow)}
			</span>

			{isEmpty && showEmptyState && (
				<div className="flex flex-wrap items-center gap-x-2 text-[13px] text-muted-foreground">
					{EMPTY_PERIOD_MESSAGE}
					{emptyAction}
				</div>
			)}

			{!isEmpty && delta && (
				<div className="flex flex-wrap items-center gap-x-2 gap-y-1">
					<CashFlowDeltaPill
						delta={delta}
						isDayPeriod={isDayPeriod}
						size="compact"
					/>
					{deltaDetail && (
						<span className="text-[11px] font-medium text-muted-foreground tabular-nums">
							{deltaDetail}
						</span>
					)}
				</div>
			)}

			<div className="grid grid-cols-2 gap-3 border-t border-border/60 pt-3">
				<CashFlowMobileMetric
					metric="income"
					info={info}
					isEmpty={isEmpty}
					isDayPeriod={isDayPeriod}
				/>
				<CashFlowMobileMetric
					metric="expenses"
					info={info}
					isEmpty={isEmpty}
					isDayPeriod={isDayPeriod}
				/>
			</div>

			{!isEmpty && (
				<SpendRatioBar
					className="mt-1"
					totalIncome={info.totalIncome}
					totalExpenses={info.totalExpenses}
					previous={comparison ?? undefined}
					previousLabel={context.previousLabel}
				/>
			)}

			{!isEmpty && comparison && context.comparisonLabel && (
				<span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
					<Calendar
						aria-hidden="true"
						className="size-3 shrink-0"
					/>
					{context.rangeLabel} {context.comparisonLabel}
				</span>
			)}
		</GlassCard>
	);
};
