/** Default filters of "Pagos fijos": active ones by next charge. */
export const PAYMENTS_DEFAULT_FILTERS: PaymentsFilters = {
	status: "active",
	frequency: undefined,
	sortBy: "nextCharge",
	order: "asc",
};

export const PAYMENTS_STATUS_OPTIONS: Option[] = [
	{ label: "Activos", value: "active" },
	{ label: "Desactivados", value: "inactive" },
	{ label: "Todos", value: "all" },
];

export const PAYMENTS_FREQUENCY_OPTIONS: Option[] = [
	{ label: "Todas las frecuencias", value: "all" },
	{ label: "Semanal", value: "WEEKLY" },
	{ label: "Quincenal", value: "BIWEEKLY" },
	{ label: "Mensual", value: "MONTHLY" },
	{ label: "Anual", value: "YEARLY" },
];

export const PAYMENTS_SORT_OPTIONS: Option[] = [
	{ label: "Próximo cobro", value: "nextCharge" },
	{ label: "Nombre", value: "name" },
	{ label: "Monto", value: "amount" },
	{ label: "Fecha de creación", value: "createdAt" },
];

export const PAYMENTS_ORDER_OPTIONS: Option[] = [
	{ label: "Ascendente", value: "asc" },
	{ label: "Descendente", value: "desc" },
];

/** List section title per sort ("Por próximo cobro · n"). */
export const PAYMENTS_SECTION_TITLES: Record<PaymentsSortBy, string> = {
	nextCharge: "Por próximo cobro",
	name: "Por nombre",
	amount: "Por monto",
	createdAt: "Por fecha de creación",
};

/** The API caps `perPage` at 100: the unified list pages through every page with this size. */
export const PAYMENTS_PAGE_SIZE = 100;
