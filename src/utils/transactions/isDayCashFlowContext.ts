/** True when the KPIs cover today and are compared against yesterday at this time. */
export const isDayCashFlowContext = (context: CashFlowPeriodContext): boolean => {
	return context.period === "day" && context.comparisonLabel !== undefined;
};
