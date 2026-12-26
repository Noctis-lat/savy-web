import type React from "react";
import {
	NO_INCOME_MESSAGE,
	OVERSPENT_SUFFIX,
	SPEND_MARKER_LEFT_ALIGN_THRESHOLD,
	SPEND_MARKER_RIGHT_ALIGN_THRESHOLD,
	SPEND_RATIO_BAR_LABEL,
	SPEND_RATIO_PREFIX,
	SPEND_RATIO_SUFFIX,
} from "@/content/transactions/cashFlowContent";
import { formatCurrency } from "@/utils/formatters/formatCurrency";
import { getSpendRatio } from "@/utils/transactions/getSpendRatio";
import { getSpendRatioMarker } from "@/utils/transactions/getSpendRatioMarker";
import { merge } from "@/utils/ui/mergeStyles";

type SpendRatioBarProps = {
	totalIncome: number;
	totalExpenses: number;
	/** Previous-range totals; draws a marker with the previous spend ratio. */
	previous?: CashFlowTotals;
	/** Short name of the previous range, shown next to the marker ("nov"). */
	previousLabel?: string;
	className?: string;
};

export const SpendRatioBar = ({
	totalIncome,
	totalExpenses,
	previous,
	previousLabel,
	className,
}: SpendRatioBarProps): React.ReactElement | null => {
	const spendRatio = getSpendRatio({ totalIncome, totalExpenses });

	if (spendRatio.kind === "hidden") return null;

	if (spendRatio.kind === "no-income") {
		return <p className={merge("text-xs text-muted-foreground", className)}>{NO_INCOME_MESSAGE}</p>;
	}

	const isOverspent = spendRatio.kind === "overspent";
	const highlight = isOverspent
		? `${formatCurrency(spendRatio.excess)} ${OVERSPENT_SUFFIX}`
		: `${spendRatio.percent}%`;
	const description = `${SPEND_RATIO_PREFIX} ${highlight} ${SPEND_RATIO_SUFFIX}`;
	const fillPercent = isOverspent ? 100 : spendRatio.fillPercent;

	const marker = getSpendRatioMarker(previous);
	const markerPosition = marker === undefined ? undefined : Math.min(marker, 100);
	const markerLabel = [previousLabel, `${marker}%`].filter(Boolean).join(" ");
	const accessibleLabel =
		marker === undefined
			? `${SPEND_RATIO_BAR_LABEL}: ${description}`
			: `${SPEND_RATIO_BAR_LABEL}: ${description} (${markerLabel})`;

	return (
		<div className={merge("flex flex-col gap-1.5", className)}>
			<p className="text-xs text-muted-foreground">
				{SPEND_RATIO_PREFIX}{" "}
				<b className={merge("font-semibold", isOverspent ? "text-destructive" : "text-foreground")}>
					{highlight}
				</b>{" "}
				{SPEND_RATIO_SUFFIX}
			</p>

			<div
				role="img"
				aria-label={accessibleLabel}
				className={merge(
					"relative h-2 rounded-[4px] bg-primary/15",
					markerPosition !== undefined && "mb-4",
				)}
			>
				<div
					className={merge(
						"h-full rounded-[4px]",
						isOverspent ? "bg-destructive" : "bg-destructive/70",
					)}
					style={{ width: `${fillPercent}%` }}
				/>

				{markerPosition !== undefined && (
					<>
						<span
							aria-hidden="true"
							className="absolute -top-[3px] h-3.5 w-0.5 -translate-x-1/2 rounded-[1px] bg-foreground"
							style={{ left: `${markerPosition}%` }}
						/>
						<span
							aria-hidden="true"
							className={merge(
								"absolute top-3.5 text-[11px] whitespace-nowrap text-muted-foreground tabular-nums",
								markerPosition > SPEND_MARKER_RIGHT_ALIGN_THRESHOLD
									? "-translate-x-full"
									: markerPosition < SPEND_MARKER_LEFT_ALIGN_THRESHOLD
										? "translate-x-0"
										: "-translate-x-1/2",
							)}
							style={{ left: `${markerPosition}%` }}
						>
							{markerLabel}
						</span>
					</>
				)}
			</div>
		</div>
	);
};
