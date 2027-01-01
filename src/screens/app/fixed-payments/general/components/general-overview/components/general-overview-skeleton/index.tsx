import type React from "react";
import { GlassCard } from "@/components/design-system/patterns/glass-card";
import { FixedPaymentsSummarySkeleton } from "@/components/payments/fixed-payments-summary-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export const GeneralOverviewSkeleton = (): React.ReactElement => (
	<div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
		<FixedPaymentsSummarySkeleton className="lg:col-span-2" />
		<GlassCard className="flex-row items-center gap-4 p-5">
			<Skeleton className="size-14 shrink-0 rounded-lg" />
			<div className="flex flex-1 flex-col gap-2">
				<Skeleton className="h-3 w-28" />
				<Skeleton className="h-4 w-24" />
				<Skeleton className="h-3 w-16" />
			</div>
			<Skeleton className="h-5 w-16" />
		</GlassCard>
	</div>
);
