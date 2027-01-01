import type React from "react";
import { FixedPaymentsSummary } from "@/components/payments/fixed-payments-summary";
import { NextChargeCard } from "@/components/payments/next-charge-card";
import { usePayments } from "@/hooks/payments/usePayments";
import { GeneralOverviewSkeleton } from "./components/general-overview-skeleton";

/**
 * Monthly summary of every fixed payment plus the nearest charge. On error it shows zero
 * values (the list owns the error state); without any fixed payment it hides itself so the
 * list empty state can teach the view.
 */
export const GeneralOverview = (): React.ReactElement | null => {
	const { activePayments, monthlyByType, nextCharge, today, hasAnyPayment, isLoading, isError } =
		usePayments();

	if (isLoading) {
		return <GeneralOverviewSkeleton />;
	}

	if (!isError && !hasAnyPayment) {
		return null;
	}

	return (
		<div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
			<FixedPaymentsSummary
				monthlyByType={monthlyByType}
				activeCount={activePayments.length}
				className="lg:col-span-2"
			/>
			<NextChargeCard
				nextCharge={nextCharge}
				today={today}
			/>
		</div>
	);
};
