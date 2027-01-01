import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useQueryServices } from "@/hooks/services/useQueryServices";
import { Bills } from "@/screens/app/bills";

vi.mock("@/hooks/services/useQueryServices", () => ({ useQueryServices: vi.fn() }));
vi.mock("@/screens/app/fixed-payments/components/fixed-payments-type-summary", () => ({
	FixedPaymentsTypeSummary: ({ type }: { type: RecurringExpenseType }) => (
		<div>fixed-payments-summary-{type}</div>
	),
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
	});

	it("renders the empty state when there is no info", () => {
		mockQueryBills({ servicesInfo: undefined });

		render(<Bills />);

		expect(screen.getByText("Sin servicios para mostrar")).toBeInTheDocument();
	});

	it("renders the type summary and content without its own create action or breadcrumbs", () => {
		mockQueryBills({ servicesInfo: INFO_FIXTURE, total: 3 });

		render(<Bills />);

		expect(screen.queryByRole("button", { name: "Nuevo servicio" })).not.toBeInTheDocument();
		expect(screen.getByText("fixed-payments-summary-SERVICE")).toBeInTheDocument();
		expect(screen.getByText("bills-filters")).toBeInTheDocument();
		expect(screen.getByText("bills-list")).toBeInTheDocument();
		expect(screen.queryByText("Inicio")).not.toBeInTheDocument();
		expect(screen.queryByRole("navigation", { name: /breadcrumb/i })).not.toBeInTheDocument();
	});
});
