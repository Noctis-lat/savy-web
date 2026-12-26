/** KPI context label for each preset period. */
export const CASH_FLOW_PERIOD_LABELS: Record<NonNullable<PeriodType>, string> = {
	day: "Hoy",
	week: "Últimos 7 días",
	month: "Este mes",
	other_month: "Mes pasado",
	quarter: "Últimos 3 meses",
	semester: "Últimos 6 meses",
	year: "Últimos 12 meses",
};

/** Rolling window length (days back from now) for the rolling presets. */
export const CASH_FLOW_ROLLING_PERIOD_DAYS: Partial<Record<NonNullable<PeriodType>, number>> = {
	week: 7,
	quarter: 90,
	semester: 180,
	year: 365,
};

export const ALL_PERIOD_LABEL = "Todo";

export const CUSTOM_PERIOD_LABEL = "Personalizado";

export const MONTH_TO_DATE_HELPER = "Comparamos contra el mismo avance del mes anterior.";

export const ALL_TIME_RANGE_LABEL = "desde el inicio";

export const OPEN_RANGE_FROM_PREFIX = "desde";

export const OPEN_RANGE_TO_PREFIX = "hasta";

export const TODAY_UNTIL_PREFIX = "hasta las";

export const COMPARISON_PREFIX = "vs";

export const DAY_COMPARISON_LABEL = "vs ayer a esta hora";

export const DAY_PREVIOUS_LABEL = "ayer";

export const FULL_MONTH_SUFFIX = "completo";

/** Info field that holds each cash-flow metric. */
export const CASH_FLOW_METRIC_FIELDS: Record<
	CashFlowMetric,
	"totalIncome" | "totalExpenses" | "netFlow"
> = {
	income: "totalIncome",
	expenses: "totalExpenses",
	netFlow: "netFlow",
};

export const CASH_FLOW_METRIC_LABELS: Record<CashFlowMetric, string> = {
	income: "Ingresos",
	expenses: "Gastos",
	netFlow: "Balance neto",
};

export const MOVEMENT_SINGULAR_LABEL = "movimiento";

export const MOVEMENT_PLURAL_LABEL = "movimientos";

export const DELTA_NEW_LABEL = "Nuevo";

export const DELTA_UNCHANGED_DAY_LABEL = "Igual que ayer";

export const DELTA_UNCHANGED_LABEL = "Igual que el periodo anterior";

export const DELTA_UP_LABEL = "Subió";

export const DELTA_DOWN_LABEL = "Bajó";

export const PREVIOUS_VALUE_CONNECTOR = "en";

export const NO_PREVIOUS_DATA_LABEL = "Sin datos del periodo anterior";

/** Footnote when the metric is new today (nothing at this time yesterday). */
export const CASH_FLOW_NO_PREVIOUS_DAY_LABELS: Record<"income" | "expenses", string> = {
	income: "No hubo ingresos ayer a esta hora",
	expenses: "No hubo gastos ayer a esta hora",
};

/** Footnote when the metric is 0 in both ranges. */
export const CASH_FLOW_BOTH_ZERO_LABELS: Record<"income" | "expenses", string> = {
	income: "Sin ingresos en ambos periodos",
	expenses: "Sin gastos en ambos periodos",
};

export const REFUNDS_NOTE = "Incluye devoluciones: te regresaron más de lo que gastaste.";

export const REFUNDS_SHORT_NOTE = "Incluye devoluciones";

export const EMPTY_PERIOD_MESSAGE = "Sin movimientos en este periodo.";

export const REGISTER_MOVEMENT_LABEL = "Registrar movimiento";

export const SPEND_RATIO_PREFIX = "Gastaste";

export const SPEND_RATIO_SUFFIX = "de lo que entró";

export const OVERSPENT_SUFFIX = "más";

export const NO_INCOME_MESSAGE = "Sin ingresos en este periodo";

/** Marker position (%) past which its label is aligned to the left of the marker. */
export const SPEND_MARKER_RIGHT_ALIGN_THRESHOLD = 85;

/** Marker position (%) below which its label is aligned to the right of the marker. */
export const SPEND_MARKER_LEFT_ALIGN_THRESHOLD = 15;

export const SPEND_RATIO_BAR_LABEL = "Gasto sobre ingresos";

export const CASH_FLOW_SUMMARY_LABEL = "Resumen de movimientos";

/** Zero totals used when the KPI info could not be loaded. */
export const EMPTY_TRANSACTIONS_INFO: TransactionsInfo = {
	totalIncome: 0,
	totalExpenses: 0,
	netFlow: 0,
	comparison: null,
};
