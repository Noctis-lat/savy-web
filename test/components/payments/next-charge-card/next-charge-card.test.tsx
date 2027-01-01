import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { NextChargeCard } from "@/components/payments/next-charge-card";
import { buildPayment } from "../../../utils/payments/paymentFixture";

const TODAY = new Date(2027, 0, 12);

const renderCard = (nextCharge?: NextPaymentCharge): void => {
	render(
		<MemoryRouter>
			<NextChargeCard
				nextCharge={nextCharge}
				today={TODAY}
			/>
		</MemoryRouter>,
	);
};

describe("NextChargeCard", () => {
	it("shows the date, when, name and amount and links to the detail", () => {
		renderCard({
			recurringExpense: buildPayment({ id: "light", name: "Luz", type: "SERVICE", amount: 45000 }),
			date: new Date(2027, 0, 15),
			sameDayCount: 0,
		});

		const link = screen.getByRole("link");
		expect(link).toHaveAttribute("href", "/app/bills/light");
		expect(link).toHaveTextContent("Próximo cobro · en 3 días");
		expect(screen.getByText("Luz")).toBeInTheDocument();
		expect(screen.getByText("15")).toBeInTheDocument();
		expect(screen.getByText("viernes")).toBeInTheDocument();
		expect(screen.getByText("$450.00")).toBeInTheDocument();
	});

	it("groups other charges of the same day and labels tomorrow", () => {
		renderCard({
			recurringExpense: buildPayment({ id: "netflix", name: "Netflix" }),
			date: new Date(2027, 0, 13),
			sameDayCount: 2,
		});

		expect(screen.getByText("Netflix y 2 más")).toBeInTheDocument();
		expect(screen.getByText("mañana")).toBeInTheDocument();
		expect(screen.getByRole("link")).toHaveAttribute("href", "/app/subscriptions/netflix");
	});

	it("renders a non-interactive empty card without charges", () => {
		renderCard();

		expect(screen.getByText("Sin cobros próximos")).toBeInTheDocument();
		expect(
			screen.getByText("Aquí verás el cobro más cercano de tus pagos fijos activos."),
		).toBeInTheDocument();
		expect(screen.queryByRole("link")).not.toBeInTheDocument();
	});
});
