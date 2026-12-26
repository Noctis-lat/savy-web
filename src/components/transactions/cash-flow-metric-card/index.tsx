import { ArrowDownLeft, ArrowUpRight, Info } from "lucide-react";
import type React from "react";
import { GlassCard } from "@/components/design-system/patterns/glass-card";
import { CashFlowDeltaPill } from "@/components/transactions/cash-flow-delta-pill";
import { CASH_FLOW_METRIC_LABELS, REFUNDS_NOTE } from "@/content/transactions/cashFlowContent";
import { formatCashFlowAmount } from "@/utils/transactions/formatCashFlowAmount";
import { getCashFlowMetricSnapshot } from "@/utils/transactions/getCashFlowMetricSnapshot";
import { getMetricDeltaDetail } from "@/utils/transactions/getMetricDeltaDetail";
import { isDayCashFlowContext } from "@/utils/transactions/isDayCashFlowContext";
import { merge } from "@/utils/ui/mergeStyles";

const METRIC_ICONS = {
	income: { icon: ArrowDownLeft, className: "bg-primary/10 text-primary" },
	expenses: { icon: ArrowUpRight, className: "bg-destructive/10 text-destructive" },
} as const;

type CashFlowMetricCardProps = {
	metric: "income" | "expenses";
	info: TransactionsInfo;
	/** True when the range has no movements: values turn muted and deltas are hidden. */
	isEmpty: boolean;
	context: CashFlowPeriodContext;
	className?: string;
};

export const CashFlowMetricCard = ({
	metric,
	info,
	isEmpty,
	context,
	className,
}: CashFlowMetricCardProps): React.ReactElement => {
	const { current, previous, delta } = getCashFlowMetricSnapshot(info, metric);
	const { icon: Icon, className: iconClassName } = METRIC_ICONS[metric];
	const isDayPeriod = isDayCashFlowContext(context);
	const showDelta = delta !== undefined && previous !== undefined && !isEmpty;
	const deltaDetail = showDelta
		? getMetricDeltaDetail({ metric, delta, current, previous, context, isDayPeriod })
		: undefined;
	const hasRefunds = metric === "expenses" && current < 0;

	return (
		<GlassCard
			variant="light"
			className={merge("gap-2 p-5", className)}
		>
			<div className="flex items-start justify-between gap-3">
				<span className="text-sm text-muted-foreground">{CASH_FLOW_METRIC_LABELS[metric]}</span>
				<span
					className={merge(
						"flex size-10 shrink-0 items-center justify-center rounded-full",
						iconClassName,
					)}
				>
					<Icon
						aria-hidden="true"
						className="size-5"
					/>
				</span>
			</div>

			<span
				className={merge(
					"-mt-2 text-3xl leading-tight font-bold tracking-tight tabular-nums",
					isEmpty ? "text-muted-foreground" : "text-foreground",
				)}
			>
				{formatCashFlowAmount(current)}
			</span>

			{showDelta && (
				<div className="flex flex-wrap items-center gap-x-2 gap-y-1">
					<CashFlowDeltaPill
						delta={delta}
						isDayPeriod={isDayPeriod}
					/>
					{deltaDetail?.secondary && (
						<span className="text-[13px] font-medium text-muted-foreground tabular-nums">
							{deltaDetail.secondary}
						</span>
					)}
				</div>
			)}

			{deltaDetail?.footnote && (
				<span className="text-xs text-muted-foreground tabular-nums">{deltaDetail.footnote}</span>
			)}

			{hasRefunds && (
				<p className="flex items-start gap-1.5 text-xs text-muted-foreground">
					<Info
						aria-hidden="true"
						className="mt-0.5 size-3 shrink-0"
					/>
					{REFUNDS_NOTE}
				</p>
			)}
		</GlassCard>
	);
};
