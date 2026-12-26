import { MONTH_TO_DATE_HELPER } from "@/content/transactions/cashFlowContent";

type CashFlowKpiFixture = {
	info: TransactionsInfo;
	total: number;
	context: CashFlowPeriodContext;
};

const TODAY_CONTEXT: CashFlowPeriodContext = {
	period: "day",
	periodLabel: "Hoy",
	rangeLabel: "26 dic, hasta las 10:40",
	comparisonLabel: "vs ayer a esta hora",
	previousLabel: "ayer",
};

/**
 * Sample KPI states shared by stories and tests. Amounts use the same units as
 * `Transaction.amount` (formatCurrency divides by 100: 3250000 → $32,500.00).
 */
export const CASH_FLOW_KPI_FIXTURES = {
	withComparison: {
		total: 47,
		context: {
			period: "month",
			periodLabel: "Este mes",
			rangeLabel: "1–26 dic",
			comparisonLabel: "vs 1–26 nov",
			previousLabel: "nov",
			helperText: MONTH_TO_DATE_HELPER,
		},
		info: {
			totalIncome: 3250000,
			totalExpenses: 1824050,
			netFlow: 1425950,
			comparison: {
				from: "2026-11-01T06:00:00.000Z",
				to: "2026-11-26T16:40:00.000Z",
				totalIncome: 3000000,
				totalExpenses: 2110000,
				netFlow: 890000,
				change: { totalIncome: 8.33, totalExpenses: -13.55, netFlow: 60.22 },
			},
		},
	},
	comparisonNull: {
		total: 13,
		context: { periodLabel: "Todo", rangeLabel: "desde el inicio" },
		info: {
			totalIncome: 6650000,
			totalExpenses: 1226426,
			netFlow: 5423574,
			comparison: null,
		},
	},
	changeNull: {
		total: 2,
		context: TODAY_CONTEXT,
		info: {
			totalIncome: 0,
			totalExpenses: 20000,
			netFlow: -20000,
			comparison: {
				from: "2026-12-25T06:00:00.000Z",
				to: "2026-12-25T16:40:00.000Z",
				totalIncome: 0,
				totalExpenses: 0,
				netFlow: 0,
				change: { totalIncome: null, totalExpenses: null, netFlow: null },
			},
		},
	},
	netFlowSignFlip: {
		total: 52,
		context: {
			period: "other_month",
			periodLabel: "Mes pasado",
			rangeLabel: "1–30 nov",
			comparisonLabel: "vs octubre completo",
			previousLabel: "oct",
		},
		info: {
			totalIncome: 3500000,
			totalExpenses: 3840000,
			netFlow: -340000,
			comparison: {
				from: "2026-10-01T06:00:00.000Z",
				to: "2026-11-01T06:00:00.000Z",
				totalIncome: 3300000,
				totalExpenses: 3180000,
				netFlow: 120000,
				change: { totalIncome: 6.06, totalExpenses: 20.75, netFlow: -383.33 },
			},
		},
	},
	negativeExpenses: {
		total: 3,
		context: {
			period: "week",
			periodLabel: "Últimos 7 días",
			rangeLabel: "20–26 dic",
			comparisonLabel: "vs 13–19 dic",
			previousLabel: "13–19 dic",
		},
		info: {
			totalIncome: 0,
			totalExpenses: -125000,
			netFlow: 125000,
			comparison: {
				from: "2026-12-13T16:40:00.000Z",
				to: "2026-12-20T16:40:00.000Z",
				totalIncome: 350000,
				totalExpenses: 398000,
				netFlow: -48000,
				change: { totalIncome: -100, totalExpenses: -131.41, netFlow: 360.42 },
			},
		},
	},
	allZeros: {
		total: 0,
		context: TODAY_CONTEXT,
		info: {
			totalIncome: 0,
			totalExpenses: 0,
			netFlow: 0,
			comparison: {
				from: "2026-12-25T06:00:00.000Z",
				to: "2026-12-25T16:40:00.000Z",
				totalIncome: 0,
				totalExpenses: 0,
				netFlow: 0,
				change: { totalIncome: null, totalExpenses: null, netFlow: null },
			},
		},
	},
} satisfies Record<string, CashFlowKpiFixture>;
