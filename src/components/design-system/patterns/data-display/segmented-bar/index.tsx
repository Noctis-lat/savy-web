import type React from "react";
import { merge } from "@/utils/ui/mergeStyles";

type SegmentedBarSegment = {
	id: string;
	label: string;
	value: number;
	/** Background class of the segment and its legend dot (e.g. `bg-primary`). */
	colorClassName: string;
};

type SegmentedBarProps = {
	segments: readonly SegmentedBarSegment[];
	formatValue?: (value: number) => string;
	showLegend?: boolean;
	/** Accessible summary of the bar (the segments themselves are decorative). */
	ariaLabel: string;
	className?: string;
};

const defaultFormatValue = (value: number): string => value.toLocaleString("es-MX");

/**
 * Horizontal bar split into segments proportional to each value's share of the total, with an
 * optional legend. Zero or negative values get no segment; a zero total renders an empty track.
 */
export const SegmentedBar = ({
	segments,
	formatValue = defaultFormatValue,
	showLegend = true,
	ariaLabel,
	className,
}: SegmentedBarProps): React.ReactElement => {
	const total = segments.reduce((sum, segment) => sum + Math.max(segment.value, 0), 0);
	const visibleSegments = total > 0 ? segments.filter((segment) => segment.value > 0) : [];

	return (
		<div className={merge("flex flex-col gap-3", className)}>
			<div
				role="img"
				aria-label={ariaLabel}
				data-slot="segmented-bar-track"
				className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full bg-muted"
			>
				{visibleSegments.map((segment) => (
					<div
						key={segment.id}
						data-slot="segmented-bar-segment"
						className={merge("h-full min-w-0", segment.colorClassName)}
						style={{ width: `${(segment.value / total) * 100}%` }}
					/>
				))}
			</div>

			{showLegend && (
				<ul className="grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-3">
					{segments.map((segment) => (
						<li
							key={segment.id}
							className="flex min-w-0 items-center gap-2 text-sm"
						>
							<span
								aria-hidden="true"
								className={merge("size-2 shrink-0 rounded-full", segment.colorClassName)}
							/>
							<span className="truncate text-muted-foreground">{segment.label}</span>
							<span className="ml-auto shrink-0 font-medium tabular-nums text-foreground">
								{formatValue(segment.value)}
							</span>
						</li>
					))}
				</ul>
			)}
		</div>
	);
};
