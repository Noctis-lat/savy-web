import type React from "react";
import { Empty } from "@/components/design-system/patterns/feedback/empty";
import { CreatePayment } from "@/components/payments/create-payment";
import { useQueryRecurringExpenses } from "@/hooks/recurring-expenses/useQueryRecurringExpenses";
import { PaymentsFilters } from "./components/payments-filters";
import { PaymentsKpis } from "./components/payments-kpis";
import { PaymentsList } from "./components/payments-list";
import { PaymentsSkeleton } from "./components/payments-skeleton";

/** The KPIs of this tab only count unclassified recurring expenses, like its list. */
const PAYMENTS_KPIS_PARAMS: RecurringExpenseParams = { type: "UNCLASSIFIED" };

export const Payments = (): React.ReactElement => {
	const { recurringExpensesInfo, total, isLoading } =
		useQueryRecurringExpenses(PAYMENTS_KPIS_PARAMS);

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
		<div className="flex flex-col gap-6 py-4">
			<div className="flex justify-end">
				<CreatePayment mode="button" />
			</div>
			<PaymentsKpis
				info={recurringExpensesInfo}
				total={total}
			/>
			<PaymentsFilters />
			<PaymentsList />
		</div>
	);
};
