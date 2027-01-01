import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FixedPaymentsSummary } from "@/components/payments/fixed-payments-summary";

const MONTHLY_BY_TYPE: Record<RecurringExpenseType, number> = {
	SUBSCRIPTION: 25000,
	SERVICE: 25000,
	UNCLASSIFIED: 50000,
};

describe("FixedPaymentsSummary", () => {
	it("summarizes every type with the yearly hint and a legend per type", () => {
		render(
			<FixedPaymentsSummary
				monthlyByType={MONTHLY_BY_TYPE}
				activeCount={4}
			/>,
		);

		expect(screen.getByText("Pagas al mes")).toBeInTheDocument();
		expect(screen.getByText("4 activos")).toBeInTheDocument();
		expect(screen.getByText("$1,000.00")).toBeInTheDocument();
		expect(screen.getByText("≈ $12,000.00 al año")).toBeInTheDocument();
		expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
			"Suscripciones$250.00",
			"Servicios$250.00",
			"Recurrentes$500.00",
		]);
	});

	it("uses the singular for one active payment", () => {
		render(
			<FixedPaymentsSummary
				monthlyByType={MONTHLY_BY_TYPE}
				activeCount={1}
			/>,
		);

		expect(screen.getByText("1 activo")).toBeInTheDocument();
	});

	it("summarizes the selected type against the rest", () => {
		render(
			<FixedPaymentsSummary
				monthlyByType={MONTHLY_BY_TYPE}
				activeCount={4}
				selectedType="UNCLASSIFIED"
				selectedCount={1}
			/>,
		);

		expect(screen.getByText("Gastos recurrentes al mes")).toBeInTheDocument();
		expect(screen.getByText("1 de 4 pagos fijos")).toBeInTheDocument();
		expect(screen.getByText("$500.00", { selector: ".text-3xl" })).toBeInTheDocument();
		expect(screen.getByText("50 % de tus pagos fijos")).toBeInTheDocument();
		expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
			"Recurrentes$500.00",
			"Resto$500.00",
		]);
	});

	it("shows a zero share without fixed payments", () => {
		render(
			<FixedPaymentsSummary
				monthlyByType={{ SUBSCRIPTION: 0, SERVICE: 0, UNCLASSIFIED: 0 }}
				activeCount={1}
				selectedType="SERVICE"
				selectedCount={0}
			/>,
		);

		expect(screen.getByText("0 % de tus pagos fijos")).toBeInTheDocument();
		expect(screen.getByText("0 de 1 pago fijo")).toBeInTheDocument();
	});
});
