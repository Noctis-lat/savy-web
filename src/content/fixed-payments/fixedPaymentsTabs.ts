import { CalendarClock, Receipt, Repeat } from "lucide-react";
import { ROUTES } from "@/app/router/routes";

export const FIXED_PAYMENTS_TABS = [
	{ label: "Suscripciones", value: ROUTES.APP.SUBSCRIPTIONS.ROOT, icon: Repeat },
	{ label: "Servicios", value: ROUTES.APP.BILLS.ROOT, icon: Receipt },
	{ label: "Gastos recurrentes", value: ROUTES.APP.PAYMENTS.ROOT, icon: CalendarClock },
] as const;
