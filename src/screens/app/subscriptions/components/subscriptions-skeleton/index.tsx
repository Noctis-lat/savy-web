import type React from "react";
import { GlassCard } from "@/components/design-system/patterns/glass-card";
import { Skeleton } from "@/components/ui/skeleton";

const KPI_SKELETONS = ["kpi-skel-1", "kpi-skel-2"] as const;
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
			{/* KPIs */}
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
				{KPI_SKELETONS.map((key) => (
					<GlassCard
						key={key}
						className="p-5"
					>
						<div className="flex items-center justify-between gap-3">
							<div className="flex flex-col gap-1">
								<Skeleton className="h-4 w-20" />
								<Skeleton className="h-8 w-28" />
							</div>
							<Skeleton className="size-10 rounded-full" />
						</div>
					</GlassCard>
				))}
			</div>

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
