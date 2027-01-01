import { CalendarClock, LayoutGrid, Receipt, Repeat } from "lucide-react";
import { ROUTES } from "@/app/router/routes";

export const FIXED_PAYMENTS_TABS = [
	{ label: "General", value: ROUTES.APP.FIXED_PAYMENTS.ROOT, icon: LayoutGrid },
	{ label: "Suscripciones", value: ROUTES.APP.SUBSCRIPTIONS.ROOT, icon: Repeat },
	{ label: "Servicios", value: ROUTES.APP.BILLS.ROOT, icon: Receipt },
	{ label: "Gastos recurrentes", value: ROUTES.APP.PAYMENTS.ROOT, icon: CalendarClock },
] as const;
