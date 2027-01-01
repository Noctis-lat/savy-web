import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useQueryServices } from "@/hooks/services/useQueryServices";
import { Bills } from "@/screens/app/bills";

vi.mock("@/hooks/services/useQueryServices", () => ({ useQueryServices: vi.fn() }));
vi.mock("@/components/bills/create-bill", () => ({
	CreateBill: () => <button type="button">Nuevo servicio</button>,
}));
vi.mock("@/screens/app/bills/components/bills-kpis", () => ({
	BillsKpis: () => <div>bills-kpis</div>,
}));
vi.mock("@/screens/app/bills/components/bills-filters", () => ({
	BillsFilters: () => <div>bills-filters</div>,
}));
vi.mock("@/screens/app/bills/components/bills-list", () => ({
	BillsList: () => <div>bills-list</div>,
}));

type QueryBillsResult = ReturnType<typeof useQueryServices>;

const INFO_FIXTURE = {} as RecurringByTypeInfo;

const mockQueryBills = (overrides: Partial<QueryBillsResult>): void => {
	vi.mocked(useQueryServices).mockReturnValue({
		services: undefined,
		servicesInfo: undefined,
		page: undefined,
		perPage: undefined,
		total: undefined,
		totalPages: undefined,
		isLoading: false,
		...overrides,
	});
};

describe("Bills screen", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders the skeleton while loading", () => {
		mockQueryBills({ isLoading: true });

		const { container } = render(<Bills />);

		expect(container.querySelector('[data-slot="skeleton"]')).toBeInTheDocument();
		expect(screen.queryByRole("button", { name: "Nuevo servicio" })).not.toBeInTheDocument();
	});

	it("renders the empty state when there is no info", () => {
		mockQueryBills({ servicesInfo: undefined });

		render(<Bills />);

		expect(screen.getByText("Sin servicios para mostrar")).toBeInTheDocument();
	});

	it("renders the create action and content without its own breadcrumbs", () => {
		mockQueryBills({ servicesInfo: INFO_FIXTURE, total: 3 });

		render(<Bills />);

		expect(screen.getByRole("button", { name: "Nuevo servicio" })).toBeInTheDocument();
		expect(screen.getByText("bills-kpis")).toBeInTheDocument();
		expect(screen.getByText("bills-filters")).toBeInTheDocument();
		expect(screen.getByText("bills-list")).toBeInTheDocument();
		expect(screen.queryByText("Inicio")).not.toBeInTheDocument();
		expect(screen.queryByRole("navigation", { name: /breadcrumb/i })).not.toBeInTheDocument();
	});
});
