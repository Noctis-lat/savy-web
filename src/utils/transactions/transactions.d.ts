/** Cash-flow metric shown in the transactions KPIs. */
type CashFlowMetric = "income" | "expenses" | "netFlow";

/** How a cash-flow KPI should present its change vs the previous range. */
type CashFlowDelta =
	| {
			kind: "percent";
			percent: number;
			difference: number;
			direction: "up" | "down";
			tone: DeltaTone;
	  }
	| {
			kind: "amount";
			difference: number;
			direction: "up" | "down";
			tone: DeltaTone;
			reason: "sign-flip" | "previous-zero" | "negative-expenses";
	  }
	| { kind: "new"; tone: "neutral" }
	| { kind: "unchanged"; tone: "neutral" };

/** Share of income spent in the current range. */
type SpendRatio =
	| { kind: "hidden" }
	| { kind: "no-income" }
	| { kind: "ratio"; percent: number; fillPercent: number }
	| { kind: "overspent"; excess: number };

/** Income and expenses totals for one range. */
type CashFlowTotals = {
	totalIncome: number;
	totalExpenses: number;
};

/** Human-readable labels describing the KPI period and its comparison. */
type CashFlowPeriodContext = {
	period?: PeriodType;
	periodLabel: string;
	rangeLabel: string;
	comparisonLabel?: string;
	previousLabel?: string;
	helperText?: string;
};
