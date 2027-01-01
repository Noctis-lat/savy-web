import type React from "react";
import { FixedPaymentsSummary } from "@/components/payments/fixed-payments-summary";
import { FixedPaymentsSummarySkeleton } from "@/components/payments/fixed-payments-summary-skeleton";
import { usePayments } from "@/hooks/payments/usePayments";

type FixedPaymentsTypeSummaryProps = {
	type: RecurringExpenseType;
};

/**
 * Summary of one fixed payment type tab: its monthly amount against every active fixed payment.
 * On error it shows zero values; the tab list owns the error state.
 */
export const FixedPaymentsTypeSummary = ({
	type,
}: FixedPaymentsTypeSummaryProps): React.ReactElement => {
	const { activePayments, monthlyByType, isLoading } = usePayments(type);

	if (isLoading) {
		return <FixedPaymentsSummarySkeleton />;
	}

	const selectedCount = activePayments.filter(
		(recurringExpense) => recurringExpense.type === type,
	).length;

	return (
		<FixedPaymentsSummary
			monthlyByType={monthlyByType}
			activeCount={activePayments.length}
			selectedType={type}
			selectedCount={selectedCount}
		/>
	);
};
