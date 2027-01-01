import { format } from "date-fns";
import { es } from "date-fns/locale";
import { WEEKDAY_NAMES } from "@/content/recurring-expenses/recurringExpenseContent";

/**
 * Short billing day of a "Pagos fijos" row ("Mensual · **día 3** · Nu"): weekday for WEEKLY,
 * both days for BIWEEKLY, day + createdAt month for YEARLY (savy-core rule).
 * @example formatPaymentSchedule({ frequency: "BIWEEKLY", billingDays: [30, 15], createdAt }) // "días 15 y 30"
 */
export const formatPaymentSchedule = (
	recurringExpense: Pick<RecurringExpense, "frequency" | "billingDays" | "createdAt">,
): string | undefined => {
	const { frequency, createdAt } = recurringExpense;
	const billingDays = [...recurringExpense.billingDays].sort((previous, next) => previous - next);
	const [firstDay, secondDay] = billingDays;
	if (firstDay === undefined) return undefined;

	if (frequency === "WEEKLY") return WEEKDAY_NAMES[firstDay];
	if (frequency === "BIWEEKLY" && secondDay !== undefined) return `días ${firstDay} y ${secondDay}`;
	if (frequency === "YEARLY") {
		return `${firstDay} de ${format(new Date(createdAt), "MMMM", { locale: es })}`;
	}

	return `día ${firstDay}`;
};
