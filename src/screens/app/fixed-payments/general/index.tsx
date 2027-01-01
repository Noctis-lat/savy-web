import type React from "react";
import { GeneralFilters } from "./components/general-filters";
import { GeneralList } from "./components/general-list";
import { GeneralOverview } from "./components/general-overview";

export const FixedPaymentsGeneral = (): React.ReactElement => {
	return (
		<div className="flex flex-col gap-5 pt-3">
			<GeneralOverview />
			<GeneralFilters />
			<GeneralList />
		</div>
	);
};
