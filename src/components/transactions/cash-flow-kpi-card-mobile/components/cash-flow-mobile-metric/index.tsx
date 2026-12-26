import type React from "react";
import { CashFlowDeltaPill } from "@/components/transactions/cash-flow-delta-pill";
import {
	CASH_FLOW_METRIC_LABELS,
	REFUNDS_SHORT_NOTE,
} from "@/content/transactions/cashFlowContent";
import { formatCashFlowAmount } from "@/utils/transactions/formatCashFlowAmount";
import { getCashFlowMetricSnapshot } from "@/utils/transactions/getCashFlowMetricSnapshot";
import { merge } from "@/utils/ui/mergeStyles";

const METRIC_DOT_CLASSES = {
	income: "bg-primary",
	expenses: "bg-destructive/70",
} as const;

type CashFlowMobileMetricProps = {
	metric: "income" | "expenses";
	info: TransactionsInfo;
	isEmpty: boolean;
	isDayPeriod: boolean;
};

export const CashFlowMobileMetric = ({
	metric,
	info,
	isEmpty,
	isDayPeriod,
}: CashFlowMobileMetricProps): React.ReactElement => {
	const { current, delta } = getCashFlowMetricSnapshot(info, metric);
	const hasRefunds = metric === "expenses" && current < 0;

	return (
		<div className="flex min-w-0 flex-col items-start gap-1">
			<span className="flex items-center gap-1.5 text-xs text-muted-foreground">
				<span
					aria-hidden="true"
					className={merge("size-2 shrink-0 rounded-full", METRIC_DOT_CLASSES[metric])}
				/>
				{CASH_FLOW_METRIC_LABELS[metric]}
			</span>

			<span
				className={merge(
					"max-w-full truncate text-base font-bold tabular-nums",
					isEmpty ? "text-muted-foreground" : "text-foreground",
				)}
			>
				{formatCashFlowAmount(current)}
			</span>

			{delta && !isEmpty && (
				<CashFlowDeltaPill
					delta={delta}
					isDayPeriod={isDayPeriod}
					size="compact"
				/>
			)}

			{hasRefunds && (
				<span className="text-[11px] text-muted-foreground">{REFUNDS_SHORT_NOTE}</span>
			)}
		</div>
	);
};
