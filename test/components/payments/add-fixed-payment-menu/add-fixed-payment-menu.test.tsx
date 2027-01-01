import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AddFixedPaymentMenu } from "@/components/payments/add-fixed-payment-menu";

type CreateStubProps = { open?: boolean; onOpenChange?: (open: boolean) => void };

const { renderCreateStub } = vi.hoisted(() => ({
	renderCreateStub:
		(name: string) =>
		({ open, onOpenChange }: CreateStubProps) =>
			open ? (
				<div role="dialog">
					{name}
					<button
						type="button"
						onClick={() => onOpenChange?.(false)}
					>
						Cerrar
					</button>
				</div>
			) : null,
}));

vi.mock("@/components/subscriptions/create-subscription", () => ({
	CreateSubscription: renderCreateStub("create-subscription"),
}));
vi.mock("@/components/bills/create-bill", () => ({
	CreateBill: renderCreateStub("create-bill"),
}));
vi.mock("@/components/payments/create-payment", () => ({
	CreatePayment: renderCreateStub("create-payment"),
}));

describe("AddFixedPaymentMenu", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("lists the three fixed payment types", async () => {
		const user = userEvent.setup();
		render(<AddFixedPaymentMenu />);

		await user.click(screen.getByRole("button", { name: "Agregar pago fijo" }));

		expect(screen.getByText("¿Qué pago quieres agregar?")).toBeInTheDocument();
		expect(screen.getAllByRole("menuitem").map((item) => item.textContent)).toEqual([
			"SuscripciónApps y plataformas que se renuevan solas.",
			"ServicioLo que llega en recibo a tu casa.",
			"Gasto recurrenteCualquier otro pago fijo de cada periodo.",
		]);
	});

	it.each([
		["Suscripción", "create-subscription"],
		["Servicio", "create-bill"],
		["Gasto recurrente", "create-payment"],
	])("opens the create modal of %s", async (typeLabel, createName) => {
		const user = userEvent.setup();
		render(<AddFixedPaymentMenu />);

		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
		await user.click(screen.getByRole("button", { name: "Agregar pago fijo" }));
		await user.click(screen.getByRole("menuitem", { name: new RegExp(`^${typeLabel}`) }));

		expect(screen.getByRole("dialog")).toHaveTextContent(createName);

		await user.click(screen.getByRole("button", { name: "Cerrar" }));
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
	});
});
