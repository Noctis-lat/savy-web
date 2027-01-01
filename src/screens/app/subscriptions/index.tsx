import type React from "react";
import { Empty } from "@/components/design-system/patterns/feedback/empty";
import { CreateSubscription } from "@/components/subscriptions/create-subscription";
import { useQuerySubscriptions } from "@/hooks/subscriptions/useQuerySubscriptions";
import { SubscriptionsFilters } from "./components/subscriptions-filters";
import { SubscriptionsKpis } from "./components/subscriptions-kpis";
import { SubscriptionsList } from "./components/subscriptions-list";
import { SubscriptionsSkeleton } from "./components/subscriptions-skeleton";

export const Subscriptions = (): React.ReactElement => {
	const { subscriptionsInfo, total, isLoading } = useQuerySubscriptions();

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
		<div className="flex flex-col gap-6 py-4">
			<div className="flex justify-end">
				<CreateSubscription mode="button" />
			</div>
			<SubscriptionsKpis
				info={subscriptionsInfo}
				total={total}
			/>
			<SubscriptionsFilters />
			<SubscriptionsList />
		</div>
	);
};
