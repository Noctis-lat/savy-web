import type React from "react";
import { GlassCard } from "@/components/design-system/patterns/glass-card";
import { FixedPaymentsSummarySkeleton } from "@/components/payments/fixed-payments-summary-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

const ROW_SKELETONS = [
	"row-skel-1",
	"row-skel-2",
	"row-skel-3",
	"row-skel-4",
	"row-skel-5",
] as const;

export const SubscriptionsSkeleton = (): React.ReactElement => {
	return (
		<div className="flex flex-col gap-5 pt-3">
			<FixedPaymentsSummarySkeleton />

			{/* Filters */}
			<div className="flex items-center gap-2">
				<Skeleton className="h-9 flex-1 rounded-md sm:max-w-sm" />
				<Skeleton className="size-9 rounded-md" />
			</div>

			{/* List */}
			<GlassCard className="overflow-hidden p-0">
				{ROW_SKELETONS.map((key) => (
					<div
						key={key}
						className="flex items-center gap-3 border-b border-border/30 px-4 py-3 last:border-b-0"
					>
						<Skeleton className="size-10 rounded-full" />
						<div className="flex flex-1 flex-col gap-1">
							<Skeleton className="h-4 w-32" />
							<Skeleton className="h-3 w-64" />
						</div>
						<Skeleton className="h-4 w-20" />
					</div>
				))}
			</GlassCard>
		</div>
	);
};
