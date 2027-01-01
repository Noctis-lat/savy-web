import type React from "react";
import { Empty } from "@/components/design-system/patterns/feedback/empty";
import { useQueryServices } from "@/hooks/services/useQueryServices";
import { BillsFilters } from "./components/bills-filters";
import { BillsKpis } from "./components/bills-kpis";
import { BillsList } from "./components/bills-list";
import { BillsSkeleton } from "./components/bills-skeleton";

export const Bills = (): React.ReactElement => {
	const { servicesInfo, total, isLoading } = useQueryServices();

	if (isLoading) {
		return <BillsSkeleton />;
	}

	if (!servicesInfo) {
		return (
			<Empty
				title="Sin servicios para mostrar"
				description="No hay servicios para mostrar"
			/>
		);
	}

	return (
		<div className="flex flex-col gap-5 pt-3">
			<BillsKpis
				info={servicesInfo}
				total={total}
			/>
			<BillsFilters />
			<BillsList />
		</div>
	);
};
