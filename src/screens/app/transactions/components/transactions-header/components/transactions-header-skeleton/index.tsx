import type React from "react";
import { GlassCard } from "@/components/design-system/patterns/glass-card";
import { Skeleton } from "@/components/ui/skeleton";

const METRIC_SKELETONS = ["income-skeleton", "expenses-skeleton"] as const;

/** Mirrors the cash-flow KPI layout so nothing jumps when the data arrives. */
export const TransactionsHeaderSkeleton = (): React.ReactElement => {
	return (
		<div
			data-testid="transactions-header-skeleton"
			aria-busy="true"
		>
			<div className="hidden flex-col gap-4 sm:flex">
				<Skeleton className="h-6 w-64 rounded-full" />

				<div className="grid grid-cols-4 items-stretch gap-4">
					<GlassCard
						variant="light"
						className="col-span-2 gap-2.5 p-5"
					>
						<div className="flex items-center justify-between gap-3">
							<Skeleton className="h-4 w-[110px]" />
							<Skeleton className="h-[22px] w-[120px] rounded-full" />
						</div>
						<Skeleton className="h-[34px] w-[220px]" />
						<Skeleton className="h-[18px] w-[260px]" />
						<div className="mt-1 flex flex-col gap-1.5 pb-4">
							<Skeleton className="h-3 w-40" />
							<Skeleton className="h-2 w-full rounded-[4px]" />
						</div>
					</GlassCard>

					{METRIC_SKELETONS.map((key) => (
						<GlassCard
							key={key}
							variant="light"
							className="gap-2 p-5"
						>
							<div className="flex items-start justify-between gap-3">
								<Skeleton className="h-4 w-20" />
								<Skeleton className="size-10 rounded-full" />
							</div>
							<Skeleton className="-mt-2 h-[30px] w-40" />
							<Skeleton className="h-[18px] w-[140px]" />
						</GlassCard>
					))}
				</div>
			</div>

			<GlassCard
				variant="light"
				className="gap-2.5 p-4 sm:hidden"
			>
				<div className="flex items-center justify-between gap-2">
					<Skeleton className="h-4 w-[110px]" />
					<Skeleton className="h-[22px] w-[110px] rounded-full" />
				</div>
				<Skeleton className="h-8 w-48" />
				<Skeleton className="h-4 w-56" />
				<div className="grid grid-cols-2 gap-3 border-t border-border/60 pt-3">
					{METRIC_SKELETONS.map((key) => (
						<div
							key={key}
							className="flex flex-col gap-1"
						>
							<Skeleton className="h-3.5 w-16" />
							<Skeleton className="h-5 w-28" />
							<Skeleton className="h-4 w-14 rounded-full" />
						</div>
					))}
				</div>
				<div className="mt-1 flex flex-col gap-1.5">
					<Skeleton className="h-3 w-40" />
					<Skeleton className="h-2 w-full rounded-[4px]" />
				</div>
			</GlassCard>
		</div>
	);
};
