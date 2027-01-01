import { PAYMENT_TYPE_STYLES } from "@/content/payments/paymentTypeStyles";
import { buildRoute } from "@/utils/routing/buildRoute";

/**
 * Detail route of a recurring expense by type (suscripción, servicio or gasto recurrente).
 * @example buildPaymentDetailHref({ id: "1", type: "SERVICE" }) // "/app/bills/1"
 */
export const buildPaymentDetailHref = (
	recurringExpense: Pick<RecurringExpense, "id" | "type">,
): string => {
	const { detailRoute, detailParam } = PAYMENT_TYPE_STYLES[recurringExpense.type];
	return buildRoute(detailRoute, { [detailParam]: recurringExpense.id });
};
