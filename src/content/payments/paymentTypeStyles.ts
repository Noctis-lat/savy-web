import type { LucideIcon } from "lucide-react";
import { CalendarClock, Receipt, Repeat } from "lucide-react";
import { ROUTES } from "@/app/router/routes";

type PaymentTypeStyle = {
	/** Singular name (type picker option). */
	label: string;
	/** Plural name (legend, type empty state, tabs). */
	pluralLabel: string;
	/** Type tag of the unified rows. */
	tagLabel: string;
	/** Short plural shown in the summary legend. */
	legendLabel: string;
	/** Default icon when the item has no icon. */
	icon: LucideIcon;
	/** Dot of the legend and segment of the summary bar. */
	barClassName: string;
	/** Soft background (type tag, filtered summary badge, picker/empty icon). */
	softBgClassName: string;
	/** Text color on the soft background (type tag, badge, picker icon). */
	textClassName: string;
	/** Summary title when the type is selected ("{Tipo} al mes"). */
	summaryTitle: string;
	/** Empty state of the selected type. */
	emptyTitle: string;
	emptyDescription: string;
	addLabel: string;
	newLabel: string;
	/** Type picker option. */
	pickerDescription: string;
	pickerExamples: string;
	/** List, creation, detail and edit routes and the detail `:param` name (ROUTES placeholders). */
	rootRoute: string;
	newRoute: string;
	detailRoute: string;
	editRoute: string;
	detailParam: string;
};

/**
 * Type styles of "Pagos fijos" (ported from mobile `paymentTypeStyles`). Web uses Tailwind
 * classes only (no hex): Suscripción → primary, Servicio → amber, Recurrente → indigo.
 */
export const PAYMENT_TYPE_STYLES: Record<RecurringExpenseType, PaymentTypeStyle> = {
	SUBSCRIPTION: {
		label: "Suscripción",
		tagLabel: "Suscripción",
		pluralLabel: "Suscripciones",
		legendLabel: "Suscripciones",
		icon: Repeat,
		barClassName: "bg-primary",
		softBgClassName: "bg-primary/10",
		textClassName: "text-primary",
		summaryTitle: "Suscripciones al mes",
		emptyTitle: "Sin suscripciones",
		emptyDescription:
			"Registra Netflix, Spotify, iCloud… Savy te avisa antes de cada cobro y te dice cuánto pagas al mes.",
		addLabel: "Agregar suscripción",
		newLabel: "Nueva suscripción",
		pickerDescription: "Apps y plataformas que se renuevan solas.",
		pickerExamples: "Netflix, Spotify, iCloud",
		rootRoute: ROUTES.APP.SUBSCRIPTIONS.ROOT,
		newRoute: ROUTES.APP.SUBSCRIPTIONS.NEW,
		detailRoute: ROUTES.APP.SUBSCRIPTIONS.DETAIL,
		editRoute: ROUTES.APP.SUBSCRIPTIONS.EDIT,
		detailParam: "subscription_id",
	},
	SERVICE: {
		label: "Servicio",
		tagLabel: "Servicio",
		pluralLabel: "Servicios",
		legendLabel: "Servicios",
		icon: Receipt,
		barClassName: "bg-amber-500",
		softBgClassName: "bg-amber-500/15",
		textClassName: "text-amber-700 dark:text-amber-400",
		summaryTitle: "Servicios al mes",
		emptyTitle: "Sin servicios",
		emptyDescription:
			"Luz, agua, gas, internet… lo que llega en recibo a tu casa. Savy te avisa antes de cada cobro y te dice cuánto pagas al mes.",
		addLabel: "Agregar servicio",
		newLabel: "Nuevo servicio",
		pickerDescription: "Lo que llega en recibo a tu casa.",
		pickerExamples: "Luz, agua, gas, internet",
		rootRoute: ROUTES.APP.BILLS.ROOT,
		newRoute: ROUTES.APP.BILLS.NEW,
		detailRoute: ROUTES.APP.BILLS.DETAIL,
		editRoute: ROUTES.APP.BILLS.EDIT,
		detailParam: "bill_id",
	},
	UNCLASSIFIED: {
		label: "Gasto recurrente",
		tagLabel: "Recurrente",
		pluralLabel: "Gastos recurrentes",
		legendLabel: "Recurrentes",
		icon: CalendarClock,
		barClassName: "bg-indigo-500",
		softBgClassName: "bg-indigo-500/15",
		textClassName: "text-indigo-700 dark:text-indigo-300",
		summaryTitle: "Gastos recurrentes al mes",
		emptyTitle: "Sin gastos recurrentes",
		emptyDescription:
			"Renta, colegiaturas, mantenimiento, la mensualidad del gimnasio… lo que pagas igual cada periodo y no es servicio ni suscripción.",
		addLabel: "Agregar gasto recurrente",
		newLabel: "Nuevo gasto recurrente",
		pickerDescription: "Cualquier otro pago fijo de cada periodo.",
		pickerExamples: "Renta, colegiatura, gimnasio",
		rootRoute: ROUTES.APP.PAYMENTS.ROOT,
		newRoute: ROUTES.APP.PAYMENTS.NEW,
		detailRoute: ROUTES.APP.PAYMENTS.DETAIL,
		editRoute: ROUTES.APP.PAYMENTS.EDIT,
		detailParam: "payment_id",
	},
};

/** Display order of the types (bar, legend, tabs, type picker). */
export const PAYMENT_TYPES: RecurringExpenseType[] = ["SUBSCRIPTION", "SERVICE", "UNCLASSIFIED"];
