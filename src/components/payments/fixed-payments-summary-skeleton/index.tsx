import type React from "react";
import { GlassCard } from "@/components/design-system/patterns/glass-card";
import { Skeleton } from "@/components/ui/skeleton";
import { merge } from "@/utils/ui/mergeStyles";

const LEGEND_SKELETONS = ["legend-skel-1", "legend-skel-2", "legend-skel-3"] as const;

type FixedPaymentsSummarySkeletonProps = {
	className?: string;
};

/** Loading shape of `FixedPaymentsSummary`: label + badge, amount, hint, bar and legend. */
export const FixedPaymentsSummarySkeleton = ({
	className,
}: FixedPaymentsSummarySkeletonProps): React.ReactElement => (
	<GlassCard className={merge("gap-4 p-5 sm:p-6", className)}>
		<div className="flex items-center justify-between gap-3">
			<Skeleton className="h-4 w-28" />
			<Skeleton className="h-5 w-20 rounded-full" />
		</div>
		<div className="flex flex-col gap-2">
			<Skeleton className="h-8 w-40" />
			<Skeleton className="h-4 w-32" />
		</div>
		<div className="flex flex-col gap-3">
			<Skeleton className="h-2.5 w-full rounded-full" />
			<div className="grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-3">
				{LEGEND_SKELETONS.map((key) => (
					<Skeleton
						key={key}
						className="h-4 w-full"
					/>
				))}
			</div>
		</div>
	</GlassCard>
);
