import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { GeneralList } from "@/screens/app/fixed-payments/general/components/general-list";
import { usePaymentsController } from "@/storage/payments/paymentsController";
import { buildPayment } from "../../../../utils/payments/paymentFixture";
import { mockUsePayments } from "./usePaymentsMock";

vi.mock("@/hooks/payments/usePayments", () => ({ usePayments: vi.fn() }));
vi.mock("@/components/payments/add-fixed-payment-menu", () => ({
	AddFixedPaymentMenu: () => <button type="button">Agregar pago fijo</button>,
}));

const renderList = (): void => {
	render(
		<MemoryRouter>
			<GeneralList />
		</MemoryRouter>,
	);
};

describe("GeneralList", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		usePaymentsController.getState().resetFilters();
	});

	it("renders a skeleton while loading", () => {
		mockUsePayments({ isLoading: true });

		const { container } = render(<GeneralList />);

		expect(container.querySelector('[data-slot="skeleton"]')).toBeInTheDocument();
	});

	it("retries after an error", async () => {
		const user = userEvent.setup();
		const refetch = vi.fn();
		mockUsePayments({ isError: true, refetch });
		renderList();

		expect(screen.getByText("No pudimos cargar tus pagos fijos")).toBeInTheDocument();
		await user.click(screen.getByRole("button", { name: "Reintentar" }));

		expect(refetch).toHaveBeenCalledTimes(1);
	});

	it("invites to add the first fixed payment", () => {
		mockUsePayments({ hasAnyPayment: false });
		renderList();

		expect(screen.getByText("Sin pagos fijos")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Agregar pago fijo" })).toBeInTheDocument();
	});

	it("clears the filters and the search when nothing matches", async () => {
		const user = userEvent.setup();
		mockUsePayments({ visiblePayments: [] });
		usePaymentsController.getState().setSearchQuery("gimnasio");
		usePaymentsController.getState().setStatus("inactive");
		renderList();

		expect(screen.getByText("Sin resultados para estos filtros")).toBeInTheDocument();
		await user.click(screen.getByRole("button", { name: "Limpiar filtros" }));

		expect(usePaymentsController.getState().searchQuery).toBe("");
		expect(usePaymentsController.getState().paymentsFilters.status).toBe("active");
	});

	it("titles the list by the sort and counts the rows", () => {
		mockUsePayments({
			visiblePayments: [
				buildPayment({ id: "netflix" }),
				buildPayment({ id: "spotify", name: "Spotify" }),
			],
		});
		usePaymentsController.getState().setSortBy("amount");
		renderList();

		expect(screen.getByRole("heading", { name: "Por monto" })).toBeInTheDocument();
		expect(screen.getByText("2")).toBeInTheDocument();
		expect(screen.getAllByRole("link")).toHaveLength(2);
	});
});
