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
	/** Type of the current tab; undefined summarizes every type. */
	selectedType?: RecurringExpenseType;
	/** Active items of `selectedType`. */
	selectedCount?: number;
	className?: string;
};

const REST_BAR_CLASS_NAME = "bg-muted-foreground/30";

const formatMonthly = (cents: number): string => formatCurrency(Math.round(cents));

const pluralize = (count: number, singular: string, plural: string): string =>
	count === 1 ? singular : plural;

/**
 * "Pagas al mes" card: monthly total of the active fixed payments split by type. With a
 * selected type it shows that type's monthly amount, its share and a type-vs-rest bar.
 */
export const FixedPaymentsSummary = ({
	monthlyByType,
	activeCount,
	selectedType,
	selectedCount = 0,
	className,
}: FixedPaymentsSummaryProps): React.ReactElement => {
	const monthlyTotal = PAYMENT_TYPES.reduce((total, type) => total + monthlyByType[type], 0);
	const typeStyle = selectedType ? PAYMENT_TYPE_STYLES[selectedType] : undefined;
	const typeMonthly = selectedType ? monthlyByType[selectedType] : 0;

	const label = typeStyle ? `${typeStyle.pluralLabel} al mes` : "Pagas al mes";
	const amount = typeStyle ? typeMonthly : monthlyTotal;
	const badgeLabel = typeStyle
		? `${selectedCount} de ${activeCount} ${pluralize(activeCount, "pago fijo", "pagos fijos")}`
		: `${activeCount} ${pluralize(activeCount, "activo", "activos")}`;
	const sharePercent = monthlyTotal > 0 ? Math.round((typeMonthly / monthlyTotal) * 100) : 0;
	const hint = typeStyle
		? `${sharePercent} % de tus pagos fijos`
		: `≈ ${formatMonthly(monthlyTotal * 12)} al año`;

	const segments =
		selectedType && typeStyle
			? [
					{
						id: selectedType,
						label: typeStyle.legendLabel,
						value: typeMonthly,
						colorClassName: typeStyle.barClassName,
					},
					{
						id: "rest",
						label: "Resto",
						value: monthlyTotal - typeMonthly,
						colorClassName: REST_BAR_CLASS_NAME,
					},
				]
			: PAYMENT_TYPES.map((type) => ({
					id: type,
					label: PAYMENT_TYPE_STYLES[type].legendLabel,
					value: monthlyByType[type],
					colorClassName: PAYMENT_TYPE_STYLES[type].barClassName,
				}));

	return (
		<GlassCard className={merge("gap-4 p-5 sm:p-6", className)}>
			<div className="flex items-center justify-between gap-3">
				<span className="text-sm font-medium text-muted-foreground">{label}</span>
				<Badge className="bg-muted px-2 font-medium text-muted-foreground">{badgeLabel}</Badge>
			</div>

			<div className="flex flex-col gap-1">
				<span className="text-3xl font-bold tracking-tight tabular-nums text-foreground">
					{formatMonthly(amount)}
				</span>
				<span className="text-sm text-muted-foreground">{hint}</span>
			</div>

			<SegmentedBar
				segments={segments}
				formatValue={formatMonthly}
				ariaLabel={`${label}: ${formatMonthly(amount)}`}
			/>
		</GlassCard>
	);
};
