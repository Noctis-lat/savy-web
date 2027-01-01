import type React from "react";
import { Empty } from "@/components/design-system/patterns/feedback/empty";
import { useQuerySubscriptions } from "@/hooks/subscriptions/useQuerySubscriptions";
import { FixedPaymentsTypeSummary } from "@/screens/app/fixed-payments/components/fixed-payments-type-summary";
import { SubscriptionsFilters } from "./components/subscriptions-filters";
import { SubscriptionsList } from "./components/subscriptions-list";
import { SubscriptionsSkeleton } from "./components/subscriptions-skeleton";

export const Subscriptions = (): React.ReactElement => {
	const { subscriptionsInfo, isLoading } = useQuerySubscriptions();

	if (isLoading) {
		return <SubscriptionsSkeleton />;
	}

	if (!subscriptionsInfo) {
		return (
			<Empty
				title="Sin suscripciones para mostrar"
				description="No hay suscripciones para mostrar"
			/>
		);
	}

	return (
		<div className="flex flex-col gap-5 pt-3">
			<FixedPaymentsTypeSummary type="SUBSCRIPTION" />
			<SubscriptionsFilters />
			<SubscriptionsList />
		</div>
	);
};
