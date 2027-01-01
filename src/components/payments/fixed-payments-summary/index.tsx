import type React from "react";
import { SegmentedBar } from "@/components/design-system/patterns/data-display/segmented-bar";
import { GlassCard } from "@/components/design-system/patterns/glass-card";
import { Badge } from "@/components/ui/badge";
import { PAYMENT_TYPE_STYLES, PAYMENT_TYPES } from "@/content/payments/paymentTypeStyles";
import { formatCurrency } from "@/utils/formatters/formatCurrency";
import { merge } from "@/utils/ui/mergeStyles";

type FixedPaymentsSummaryProps = {
	/** Monthly amount (cents, not rounded) of the active items of each type. */
	monthlyByType: Record<RecurringExpenseType, number>;
	/** Active items of every type. */
	activeCount: number;
	className?: string;
};

const formatMonthly = (cents: number): string => formatCurrency(Math.round(cents));

/** "Pagas al mes" card: monthly total of the active fixed payments split by type. */
export const FixedPaymentsSummary = ({
	monthlyByType,
	activeCount,
	className,
}: FixedPaymentsSummaryProps): React.ReactElement => {
	const monthlyTotal = PAYMENT_TYPES.reduce((total, type) => total + monthlyByType[type], 0);
	const label = "Pagas al mes";

	const segments = PAYMENT_TYPES.map((type) => ({
		id: type,
		label: PAYMENT_TYPE_STYLES[type].legendLabel,
		value: monthlyByType[type],
		colorClassName: PAYMENT_TYPE_STYLES[type].barClassName,
	}));

	return (
		<GlassCard className={merge("gap-4 p-5 sm:p-6", className)}>
			<div className="flex items-center justify-between gap-3">
				<span className="text-sm font-medium text-muted-foreground">{label}</span>
				<Badge className="bg-muted px-2 font-medium text-muted-foreground">
					{`${activeCount} ${activeCount === 1 ? "activo" : "activos"}`}
				</Badge>
			</div>

			<div className="flex flex-col gap-1">
				<span className="text-3xl font-bold tracking-tight tabular-nums text-foreground">
					{formatMonthly(monthlyTotal)}
				</span>
				<span className="text-sm text-muted-foreground">
					{`≈ ${formatMonthly(monthlyTotal * 12)} al año`}
				</span>
			</div>

			<SegmentedBar
				segments={segments}
				formatValue={formatMonthly}
				ariaLabel={`${label}: ${formatMonthly(monthlyTotal)}`}
			/>
		</GlassCard>
	);
};
