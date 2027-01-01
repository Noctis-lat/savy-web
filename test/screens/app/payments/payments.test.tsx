import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useQueryRecurringExpenses } from "@/hooks/recurring-expenses/useQueryRecurringExpenses";
import { Payments } from "@/screens/app/payments";

vi.mock("@/hooks/recurring-expenses/useQueryRecurringExpenses", () => ({
	useQueryRecurringExpenses: vi.fn(),
}));
vi.mock("@/components/payments/create-payment", () => ({
	CreatePayment: () => <button type="button">Nuevo gasto recurrente</button>,
}));
vi.mock("@/screens/app/payments/components/payments-kpis", () => ({
	PaymentsKpis: () => <div>payments-kpis</div>,
}));
vi.mock("@/screens/app/payments/components/payments-filters", () => ({
	PaymentsFilters: () => <div>payments-filters</div>,
}));
vi.mock("@/screens/app/payments/components/payments-list", () => ({
	PaymentsList: () => <div>payments-list</div>,
}));

type QueryPaymentsResult = ReturnType<typeof useQueryRecurringExpenses>;

const INFO_FIXTURE = {} as RecurringByTypeInfo;

const mockQueryPayments = (overrides: Partial<QueryPaymentsResult>): void => {
	vi.mocked(useQueryRecurringExpenses).mockReturnValue({
		recurringExpenses: undefined,
		recurringExpensesInfo: undefined,
		page: undefined,
		perPage: undefined,
		total: undefined,
		totalPages: undefined,
		isLoading: false,
		...overrides,
	});
};

describe("Payments screen", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders the skeleton while loading", () => {
		mockQueryPayments({ isLoading: true });

		const { container } = render(<Payments />);

		expect(container.querySelector('[data-slot="skeleton"]')).toBeInTheDocument();
		expect(
			screen.queryByRole("button", { name: "Nuevo gasto recurrente" }),
		).not.toBeInTheDocument();
	});

	it("renders the empty state when there is no info", () => {
		mockQueryPayments({ recurringExpensesInfo: undefined });

		render(<Payments />);

		expect(screen.getByText("Sin gastos recurrentes para mostrar")).toBeInTheDocument();
	});

	it("scopes the KPI query to unclassified recurring expenses", () => {
		mockQueryPayments({ recurringExpensesInfo: INFO_FIXTURE, total: 1 });

		render(<Payments />);

		expect(useQueryRecurringExpenses).toHaveBeenCalledWith({ type: "UNCLASSIFIED" });
	});

	it("renders the create action and content without its own breadcrumbs", () => {
		mockQueryPayments({ recurringExpensesInfo: INFO_FIXTURE, total: 3 });

		render(<Payments />);

		expect(screen.getByRole("button", { name: "Nuevo gasto recurrente" })).toBeInTheDocument();
		expect(screen.getByText("payments-kpis")).toBeInTheDocument();
		expect(screen.getByText("payments-filters")).toBeInTheDocument();
		expect(screen.getByText("payments-list")).toBeInTheDocument();
		expect(screen.queryByText("Inicio")).not.toBeInTheDocument();
		expect(screen.queryByRole("navigation", { name: /breadcrumb/i })).not.toBeInTheDocument();
	});
});
