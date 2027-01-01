import { render, screen } from "@testing-library/react";
import type React from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { FixedPaymentRow } from "@/components/payments/fixed-payment-row";
import { buildPayment } from "../../../utils/payments/paymentFixture";

const TODAY = new Date(2027, 0, 12);

const renderRow = (props: Partial<React.ComponentProps<typeof FixedPaymentRow>>): void => {
	render(
		<MemoryRouter>
			<FixedPaymentRow
				recurringExpense={buildPayment({})}
				today={TODAY}
				{...props}
			/>
		</MemoryRouter>,
	);
};

describe("FixedPaymentRow", () => {
	it("renders name, schedule, amount and days until the next charge", () => {
		renderRow({
			recurringExpense: buildPayment({
				id: "rent",
				name: "Renta",
				type: "UNCLASSIFIED",
				amount: 900000,
			}),
			nextChargeDate: new Date(2027, 0, 15),
		});

		const link = screen.getByRole("link");
		expect(link).toHaveAttribute("href", "/app/payments/rent");
		expect(screen.getByText("Renta")).toBeInTheDocument();
		expect(screen.getByText("Mensual · día 15")).toBeInTheDocument();
		expect(screen.getByText("$9,000.00")).toBeInTheDocument();
		expect(screen.getByText("en 3 días")).toHaveClass("text-muted-foreground");
	});

	it("highlights charges due today or tomorrow", () => {
		renderRow({ nextChargeDate: new Date(2027, 0, 13) });

		expect(screen.getByText("Mañana")).toHaveClass("text-primary");
	});

	it("shows the type tag only when requested", () => {
		renderRow({ showTypeTag: true });
		expect(screen.getByText("Suscripción")).toBeInTheDocument();
	});

	it("hides the type tag by default", () => {
		renderRow({});
		expect(screen.queryByText("Suscripción")).not.toBeInTheDocument();
	});

	it("dims inactive payments and labels them instead of the days", () => {
		renderRow({
			recurringExpense: buildPayment({ isActive: false }),
			nextChargeDate: new Date(2027, 0, 15),
		});

		expect(screen.getByRole("link")).toHaveClass("opacity-60");
		expect(screen.getByText("Desactivado")).toBeInTheDocument();
		expect(screen.queryByText("en 3 días")).not.toBeInTheDocument();
	});
});
