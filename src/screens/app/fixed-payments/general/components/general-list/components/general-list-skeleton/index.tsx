import type React from "react";
import { GlassCard } from "@/components/design-system/patterns/glass-card";
import { Skeleton } from "@/components/ui/skeleton";

const ROW_SKELETONS = [
	"row-skel-1",
	"row-skel-2",
	"row-skel-3",
	"row-skel-4",
	"row-skel-5",
] as const;

export const GeneralListSkeleton = (): React.ReactElement => (
	<div className="flex flex-col gap-2">
		<Skeleton className="ml-1 h-4 w-36" />
		<GlassCard className="gap-0 overflow-hidden p-0">
			{ROW_SKELETONS.map((key) => (
				<div
					key={key}
					className="flex items-center gap-3 border-b border-border/30 px-4 py-3 last:border-b-0"
				>
					<Skeleton className="size-10 rounded-full" />
					<div className="flex flex-1 flex-col gap-1">
						<Skeleton className="h-4 w-32" />
						<Skeleton className="h-3 w-40" />
					</div>
					<div className="flex flex-col items-end gap-1">
						<Skeleton className="h-4 w-20" />
						<Skeleton className="h-3 w-14" />
					</div>
				</div>
			))}
		</GlassCard>
	</div>
);
