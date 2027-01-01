import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FixedPaymentsGeneral } from "@/screens/app/fixed-payments/general";
import { recurringExpenseService } from "@/services/recurring-expenses";
import { usePaymentsController } from "@/storage/payments/paymentsController";
import { buildPayment } from "../../../../utils/payments/paymentFixture";

vi.mock("@/services/recurring-expenses", () => ({
	recurringExpenseService: { getRecurringExpenses: vi.fn() },
}));
vi.mock("@/components/payments/add-fixed-payment-menu", () => ({
	AddFixedPaymentMenu: () => <button type="button">Agregar pago fijo</button>,
}));

const ACTIVE_PAYMENTS = [
	buildPayment({
		id: "rent",
		name: "Renta",
		type: "UNCLASSIFIED",
		amount: 900000,
		billingDays: [1],
	}),
	buildPayment({
		id: "netflix",
		name: "Netflix",
		type: "SUBSCRIPTION",
		amount: 30000,
		billingDays: [20],
	}),
	buildPayment({ id: "light", name: "Luz", type: "SERVICE", amount: 70000, billingDays: [14] }),
];

const mockService = (active: RecurringExpense[], inactiveTotal: number): void => {
	vi.mocked(recurringExpenseService.getRecurringExpenses).mockImplementation(async (params) => {
		const data = params?.isActive ? active : [];
		const total = params?.isActive ? active.length : inactiveTotal;
		return {
			data,
			info: { total, totalEstimated: 0 },
			page: 1,
			perPage: params?.perPage ?? 100,
			total,
			totalPages: 1,
		};
	});
};

const renderGeneral = (): void => {
	const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter>
				<FixedPaymentsGeneral />
			</MemoryRouter>
		</QueryClientProvider>,
	);
};

describe("FixedPaymentsGeneral", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.useFakeTimers({ toFake: ["Date"] });
		vi.setSystemTime(new Date(2027, 0, 12, 10));
		vi.stubGlobal(
			"matchMedia",
			vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
		);
		usePaymentsController.getState().resetFilters();
	});

	afterEach(() => {
		vi.useRealTimers();
		vi.unstubAllGlobals();
	});

	it("summarizes every type and lists every fixed payment by next charge with its type", async () => {
		mockService(ACTIVE_PAYMENTS, 0);
		renderGeneral();

		expect(await screen.findByText("Pagas al mes")).toBeInTheDocument();
		expect(screen.getByText("$10,000.00")).toBeInTheDocument();
		expect(screen.getByText("3 activos")).toBeInTheDocument();

		expect(screen.getByText("Por próximo cobro")).toBeInTheDocument();
		const listRows = screen
			.getAllByRole("link")
			.filter((link) => !link.textContent?.includes("Próximo cobro"));
		expect(listRows.map((row) => within(row).getByText(/Renta|Netflix|Luz/).textContent)).toEqual([
			"Luz",
			"Netflix",
			"Renta",
		]);
		expect(within(listRows[0]).getByText("Servicio")).toBeInTheDocument();
		expect(within(listRows[1]).getByText("Suscripción")).toBeInTheDocument();
		expect(within(listRows[2]).getByText("Recurrente")).toBeInTheDocument();
	});

	it("shows the nearest charge in the overview", async () => {
		mockService(ACTIVE_PAYMENTS, 0);
		renderGeneral();

		const nextChargeLink = await screen.findByRole("link", { name: /Próximo cobro/ });
		expect(nextChargeLink).toHaveAttribute("href", "/app/bills/light");
		expect(nextChargeLink).toHaveTextContent("Próximo cobro · en 2 días");
	});

	it("teaches the view and hides the overview without fixed payments", async () => {
		mockService([], 0);
		renderGeneral();

		expect(await screen.findByText("Sin pagos fijos")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Agregar pago fijo" })).toBeInTheDocument();
		expect(screen.queryByText("Pagas al mes")).not.toBeInTheDocument();
		expect(screen.queryByPlaceholderText("Buscar pago fijo…")).not.toBeInTheDocument();
	});
});
