import { ArrowDown, ArrowUp } from "lucide-react";
import type React from "react";
import { getCashFlowDeltaCopy } from "@/utils/transactions/getCashFlowDeltaCopy";
import { merge } from "@/utils/ui/mergeStyles";

const TONE_CLASSES: Record<DeltaTone, string> = {
	good: "bg-primary/10 text-primary",
	bad: "bg-destructive/10 text-destructive",
	neutral: "bg-muted-foreground/10 text-muted-foreground",
};

type CashFlowDeltaPillProps = {
	delta: CashFlowDelta;
	/** Switches the unchanged copy to "Igual que ayer". */
	isDayPeriod?: boolean;
	size?: "default" | "compact";
	className?: string;
};

export const CashFlowDeltaPill = ({
	delta,
	isDayPeriod = false,
	size = "default",
	className,
}: CashFlowDeltaPillProps): React.ReactElement => {
	const { text, accessibleText } = getCashFlowDeltaCopy(delta, isDayPeriod);
	const hasDirection = delta.kind === "percent" || delta.kind === "amount";
	const Arrow = hasDirection && delta.direction === "up" ? ArrowUp : ArrowDown;
	const isCompact = size === "compact";

	return (
		<span
			data-tone={delta.tone}
			className={merge(
				"inline-flex shrink-0 items-center rounded-full px-2 py-0.5 font-semibold whitespace-nowrap tabular-nums",
				isCompact ? "text-[11px]" : "text-[13px]",
				TONE_CLASSES[delta.tone],
				className,
			)}
		>
			{hasDirection ? (
				<>
					<span className="sr-only">{accessibleText}</span>
					<span
						aria-hidden="true"
						className="inline-flex items-center gap-0.5"
					>
						<Arrow
							className={isCompact ? "size-[11px]" : "size-[13px]"}
							strokeWidth={2.5}
						/>
						{text}
					</span>
				</>
			) : (
				text
			)}
		</span>
	);
};
