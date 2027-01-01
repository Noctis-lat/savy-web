import { differenceInCalendarDays, format } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarClock } from "lucide-react";
import type React from "react";
import { Link } from "react-router";
import { GlassCard } from "@/components/design-system/patterns/glass-card";
import { formatCurrency } from "@/utils/formatters/formatCurrency";
import { buildPaymentDetailHref } from "@/utils/payments/buildPaymentDetailHref";
import { getDaysUntilLabel } from "@/utils/recurring-expenses/getDaysUntilLabel";
import { merge } from "@/utils/ui/mergeStyles";

type NextChargeCardProps = {
	/** Nearest upcoming charge; undefined renders the empty card. */
	nextCharge?: NextPaymentCharge;
	/** Start of today (local). */
	today: Date;
	className?: string;
};

/**
 * "Próximo cobro" card: date block, when, who ("Netflix y 2 más") and amount of the nearest
 * charge among the active fixed payments. The whole card links to the payment detail.
 */
export const NextChargeCard = ({
	nextCharge,
	today,
	className,
}: NextChargeCardProps): React.ReactElement => {
	if (!nextCharge) {
		return (
			<GlassCard className={merge("flex-row items-center gap-4 p-5", className)}>
				<div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
					<CalendarClock className="size-5" />
				</div>
				<div className="flex min-w-0 flex-col gap-1">
					<span className="text-sm font-semibold text-foreground">Sin cobros próximos</span>
					<span className="text-sm text-muted-foreground">
						Aquí verás el cobro más cercano de tus pagos fijos activos.
					</span>
				</div>
			</GlassCard>
		);
	}

	const { recurringExpense, date, sameDayCount } = nextCharge;
	const isSoon = differenceInCalendarDays(date, today) <= 1;
	const whenLabel = getDaysUntilLabel(date, today).toLowerCase();
	const name =
		sameDayCount > 0 ? `${recurringExpense.name} y ${sameDayCount} más` : recurringExpense.name;

	return (
		<Link
			to={buildPaymentDetailHref(recurringExpense)}
			className={merge(
				"group block rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
				className,
			)}
		>
			<GlassCard className="h-full flex-row items-center gap-4 p-5 transition-colors duration-200 group-hover:bg-white/40">
				<div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-lg bg-primary text-primary-foreground">
					<span className="text-[11px] font-semibold uppercase leading-none">
						{format(date, "MMM", { locale: es })}
					</span>
					<span className="text-2xl font-bold leading-tight tabular-nums">{date.getDate()}</span>
				</div>

				<div className="flex min-w-0 flex-1 flex-col gap-0.5">
					<span className="text-xs text-muted-foreground">
						Próximo cobro ·{" "}
						<span className={merge(isSoon && "font-medium text-primary")}>{whenLabel}</span>
					</span>
					<span className="truncate text-sm font-semibold text-foreground">{name}</span>
					<span className="text-xs capitalize text-muted-foreground">
						{format(date, "EEEE", { locale: es })}
					</span>
				</div>

				<span className="shrink-0 text-base font-semibold tabular-nums text-foreground">
					{formatCurrency(recurringExpense.amount)}
				</span>
			</GlassCard>
		</Link>
	);
};
