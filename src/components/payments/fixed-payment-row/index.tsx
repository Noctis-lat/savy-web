import { differenceInCalendarDays } from "date-fns";
import { ChevronRight } from "lucide-react";
import { DynamicIcon, type IconName } from "lucide-react/dynamic";
import type React from "react";
import { Link } from "react-router";
import { PAYMENT_TYPE_STYLES } from "@/content/payments/paymentTypeStyles";
import { RECURRING_EXPENSE_FREQUENCY_LABELS } from "@/content/recurring-expenses/recurringExpensesOptions";
import { formatCurrency } from "@/utils/formatters/formatCurrency";
import { buildPaymentDetailHref } from "@/utils/payments/buildPaymentDetailHref";
import { formatPaymentSchedule } from "@/utils/payments/formatPaymentSchedule";
import { getDaysUntilLabel } from "@/utils/recurring-expenses/getDaysUntilLabel";
import { merge } from "@/utils/ui/mergeStyles";

type FixedPaymentRowProps = {
	recurringExpense: RecurringExpense;
	/** Next charge of the item; undefined hides the days label. */
	nextChargeDate?: Date;
	/** Start of today (local). */
	today: Date;
	/** Type tag next to the name (lists that mix types). */
	showTypeTag?: boolean;
};

/**
 * Row of a fixed payment (any type): icon, name (+ type tag), frequency and billing day,
 * amount and days until the next charge. Links to the detail of its type.
 */
export const FixedPaymentRow = ({
	recurringExpense,
	nextChargeDate,
	today,
	showTypeTag = false,
}: FixedPaymentRowProps): React.ReactElement => {
	const { name, amount, color, icon, isActive, frequency, type } = recurringExpense;
	const typeStyle = PAYMENT_TYPE_STYLES[type];
	const TypeIcon = typeStyle.icon;
	const schedule = formatPaymentSchedule(recurringExpense);
	const subtitle = [RECURRING_EXPENSE_FREQUENCY_LABELS[frequency], schedule]
		.filter(Boolean)
		.join(" · ");
	const isSoon =
		nextChargeDate !== undefined && differenceInCalendarDays(nextChargeDate, today) <= 1;

	return (
		<Link
			to={buildPaymentDetailHref(recurringExpense)}
			className={merge(
				"flex w-full items-center gap-3 border-b border-border/30 px-4 py-3 text-left outline-none transition-colors duration-200 last:border-b-0 hover:bg-white/30 focus-visible:bg-white/30 focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring/50",
				!isActive && "opacity-60",
			)}
		>
			<div
				className={merge(
					"flex size-10 shrink-0 items-center justify-center rounded-full",
					color ? "text-white" : [typeStyle.softBgClassName, typeStyle.textClassName],
				)}
				style={color ? { backgroundColor: color } : undefined}
			>
				{icon ? (
					<DynamicIcon
						name={icon as IconName}
						size={20}
					/>
				) : (
					<TypeIcon className="size-5" />
				)}
			</div>

			<div className="flex min-w-0 flex-1 flex-col gap-0.5">
				<div className="flex min-w-0 items-center gap-2">
					<span className="truncate text-sm font-semibold text-foreground">{name}</span>
					{showTypeTag && (
						<span
							className={merge(
								"shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide",
								typeStyle.softBgClassName,
								typeStyle.textClassName,
							)}
						>
							{typeStyle.tagLabel}
						</span>
					)}
				</div>
				<span className="truncate text-xs text-muted-foreground">{subtitle}</span>
			</div>

			<div className="flex shrink-0 flex-col items-end gap-0.5">
				<span className="text-sm font-semibold tabular-nums text-foreground">
					{formatCurrency(amount)}
				</span>
				{!isActive ? (
					<span className="text-xs text-muted-foreground">Desactivado</span>
				) : (
					nextChargeDate && (
						<span
							className={merge(
								"text-xs",
								isSoon ? "font-medium text-primary" : "text-muted-foreground",
							)}
						>
							{getDaysUntilLabel(nextChargeDate, today)}
						</span>
					)
				)}
			</div>

			<ChevronRight className="size-4 shrink-0 text-muted-foreground" />
		</Link>
	);
};
