import { Calendar } from "lucide-react";
import type React from "react";
import { merge } from "@/utils/ui/mergeStyles";

type CashFlowPeriodContextProps = {
	context: CashFlowPeriodContext;
	className?: string;
};

export const CashFlowPeriodContext = ({
	context,
	className,
}: CashFlowPeriodContextProps): React.ReactElement => {
	const { periodLabel, rangeLabel, comparisonLabel, helperText } = context;

	return (
		<div className={merge("flex flex-wrap items-center gap-x-2.5 gap-y-1", className)}>
			<span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-foreground">
				<Calendar
					aria-hidden="true"
					className="size-[13px] shrink-0"
				/>
				<span>
					{periodLabel} · {rangeLabel}
				</span>
				{comparisonLabel && <span className="text-muted-foreground">· {comparisonLabel}</span>}
			</span>

			{helperText && <span className="text-xs text-muted-foreground">{helperText}</span>}
		</div>
	);
};
