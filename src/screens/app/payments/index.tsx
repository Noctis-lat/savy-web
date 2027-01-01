import type React from "react";
import { Empty } from "@/components/design-system/patterns/feedback/empty";
import { useQueryRecurringExpenses } from "@/hooks/recurring-expenses/useQueryRecurringExpenses";
import { FixedPaymentsTypeSummary } from "@/screens/app/fixed-payments/components/fixed-payments-type-summary";
import { PaymentsFilters } from "./components/payments-filters";
import { PaymentsList } from "./components/payments-list";
import { PaymentsSkeleton } from "./components/payments-skeleton";

/** This tab only loads unclassified recurring expenses, like its list. */
const PAYMENTS_SCREEN_PARAMS: RecurringExpenseParams = { type: "UNCLASSIFIED" };

export const Payments = (): React.ReactElement => {
	const { recurringExpensesInfo, isLoading } = useQueryRecurringExpenses(PAYMENTS_SCREEN_PARAMS);

	if (isLoading) {
		return <PaymentsSkeleton />;
	}

	if (!recurringExpensesInfo) {
		return (
			<Empty
				title="Sin gastos recurrentes para mostrar"
				description="No hay gastos recurrentes para mostrar"
			/>
		);
	}

	return (
		<div className="flex flex-col gap-5 pt-3">
			<FixedPaymentsTypeSummary type="UNCLASSIFIED" />
			<PaymentsFilters />
			<PaymentsList />
		</div>
	);
};
