import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { ROUTES } from "@/app/router/routes";
import { FixedPayments } from "@/screens/app/fixed-payments";

vi.mock("@/components/subscriptions/create-subscription", () => ({
	CreateSubscription: () => <button type="button">Nueva suscripción</button>,
}));
vi.mock("@/components/bills/create-bill", () => ({
	CreateBill: () => <button type="button">Nuevo servicio</button>,
}));
vi.mock("@/components/payments/create-payment", () => ({
	CreatePayment: () => <button type="button">Nuevo gasto recurrente</button>,
}));

const renderFixedPayments = (initialPath: string): void => {
	const router = createMemoryRouter(
		[
			{
				Component: FixedPayments,
				children: [
					{ path: ROUTES.APP.SUBSCRIPTIONS.ROOT, element: <p>subscriptions-content</p> },
					{ path: ROUTES.APP.BILLS.ROOT, element: <p>bills-content</p> },
					{ path: ROUTES.APP.PAYMENTS.ROOT, element: <p>payments-content</p> },
				],
			},
		],
		{ initialEntries: [initialPath] },
	);

	render(<RouterProvider router={router} />);
};

describe("FixedPayments layout", () => {
	it.each([
		[ROUTES.APP.SUBSCRIPTIONS.ROOT, "Suscripciones", "subscriptions-content"],
		[ROUTES.APP.BILLS.ROOT, "Servicios", "bills-content"],
		[ROUTES.APP.PAYMENTS.ROOT, "Gastos recurrentes", "payments-content"],
	])("selects the tab that matches %s", async (path, tabLabel, content) => {
		renderFixedPayments(path);

		expect(await screen.findByText(content)).toBeInTheDocument();
		expect(screen.getByRole("tab", { name: tabLabel })).toHaveAttribute("aria-selected", "true");
	});

	it("renders breadcrumbs with the group and the active tab label", async () => {
		renderFixedPayments(ROUTES.APP.BILLS.ROOT);

		const breadcrumbs = await screen.findByRole("navigation", { name: /breadcrumb/i });

		expect(breadcrumbs).toHaveTextContent("Inicio");
		expect(breadcrumbs).toHaveTextContent("Pagos fijos");
		expect(breadcrumbs).toHaveTextContent("Servicios");
	});

	it("navigates to the selected tab content", async () => {
		const user = userEvent.setup();
		renderFixedPayments(ROUTES.APP.SUBSCRIPTIONS.ROOT);

		await screen.findByText("subscriptions-content");
		await user.click(screen.getByRole("tab", { name: "Gastos recurrentes" }));

		expect(await screen.findByText("payments-content")).toBeInTheDocument();
		expect(screen.queryByText("subscriptions-content")).not.toBeInTheDocument();
		expect(screen.getByRole("tab", { name: "Gastos recurrentes" })).toHaveAttribute(
			"aria-selected",
			"true",
		);
	});

	it.each([
		[ROUTES.APP.SUBSCRIPTIONS.ROOT, "Nueva suscripción"],
		[ROUTES.APP.BILLS.ROOT, "Nuevo servicio"],
		[ROUTES.APP.PAYMENTS.ROOT, "Nuevo gasto recurrente"],
	])("shows the create action of %s on the tabs row", async (path, actionLabel) => {
		renderFixedPayments(path);

		expect(await screen.findByRole("button", { name: actionLabel })).toBeInTheDocument();
		expect(screen.getAllByRole("button", { name: /^Nuev/ })).toHaveLength(1);
	});
});
