import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CashFlowKpis } from "@/components/transactions/cash-flow-kpis";
import { CASH_FLOW_KPI_FIXTURES } from "@/content/transactions/cashFlowKpiFixtures";

type FixtureName = keyof typeof CASH_FLOW_KPI_FIXTURES;

const renderFixture = (name: FixtureName): HTMLElement => {
	const { container } = render(<CashFlowKpis {...CASH_FLOW_KPI_FIXTURES[name]} />);
	return container;
};

const pillOf = (text: string): Element | null => screen.getByText(text).closest("[data-tone]");

const netCard = (): HTMLElement => {
	const card = screen.getByText("Balance neto").closest<HTMLElement>("[data-slot='card']");
	if (!card) throw new Error("Net card not found");
	return card;
};

describe("CashFlowKpis", () => {
	it("shows the net flow with sign and percent deltas colored by polarity", () => {
		renderFixture("withComparison");

		expect(screen.getByText("+$14,259.50")).toHaveClass("text-primary");
		expect(screen.getByText("47 movimientos")).toBeInTheDocument();
		expect(pillOf("60.2%")).toHaveClass("text-primary");
		expect(pillOf("8.3%")).toHaveClass("text-primary");
		expect(pillOf("13.6%")).toHaveClass("text-primary");
		expect(screen.getByText("Bajó 13.6%")).toBeInTheDocument();
		expect(screen.getByText("+$5,359.50 vs 1–26 nov")).toBeInTheDocument();
		expect(screen.getByText("vs $21,100.00 en nov")).toBeInTheDocument();
		expect(
			screen.getByRole("img", {
				name: "Gasto sobre ingresos: Gastaste 56% de lo que entró (nov 70%)",
			}),
		).toBeInTheDocument();
		expect(screen.getByText("nov 70%")).toBeInTheDocument();
	});

	it("shows the money difference instead of a percent when the net flow changes sign", () => {
		renderFixture("netFlowSignFlip");

		const pill = pillOf("−$4,600.00");
		expect(pill).toHaveClass("text-destructive");
		expect(screen.getByText("vs oct (+$1,200.00)")).toBeInTheDocument();

		const netPills = Array.from(netCard().querySelectorAll("[data-tone]"));
		expect(netPills).toHaveLength(1);
		expect(netPills[0]?.textContent).not.toContain("%");
		expect(pillOf("20.8%")).toHaveClass("text-destructive");
		expect(screen.getByText("$3,400.00 más")).toHaveClass("text-destructive");
	});

	it("never shows a percent when the previous range was zero", () => {
		const container = renderFixture("changeNull");

		expect(screen.getByText("Nuevo")).toBeInTheDocument();
		expect(screen.getByText("Igual que ayer")).toBeInTheDocument();
		expect(screen.getByText("ayer $0.00")).toBeInTheDocument();
		expect(screen.getByText("No hubo gastos ayer a esta hora")).toBeInTheDocument();
		expect(screen.getByText("Sin ingresos en ambos periodos")).toBeInTheDocument();
		const netPill = netCard().querySelector("[data-tone]");
		expect(netPill).toHaveClass("text-destructive");
		expect(netPill?.textContent).toContain("−$200.00");
		expect(screen.getByText("vs ayer a esta hora")).toBeInTheDocument();
		expect(container.textContent).not.toMatch(/0%|∞|NaN|Infinity/);
	});

	it("hides every comparison when the API sent none", () => {
		const container = renderFixture("comparisonNull");

		expect(screen.getByText("+$54,235.74")).toBeInTheDocument();
		expect(container.querySelectorAll("[data-tone]")).toHaveLength(0);
		expect(container.textContent).not.toMatch(/\bvs\b/);
		expect(screen.getByText("18%")).toBeInTheDocument();
	});

	it("explains refunds when expenses are negative", () => {
		renderFixture("negativeExpenses");

		expect(
			screen.getByText("Incluye devoluciones: te regresaron más de lo que gastaste."),
		).toBeInTheDocument();
		expect(screen.getByText("−$1,250.00")).toHaveClass("text-foreground");
		expect(pillOf("−$5,230.00")).toHaveClass("text-primary");
		expect(screen.getByText("vs $3,980.00")).toBeInTheDocument();
		expect(pillOf("100%")).toHaveClass("text-destructive");
		expect(screen.queryByRole("img", { name: /Gasto sobre ingresos/ })).not.toBeInTheDocument();
	});

	it("shows muted zeros, no deltas and the empty action when there are no movements", () => {
		const { container } = render(
			<CashFlowKpis
				{...CASH_FLOW_KPI_FIXTURES.allZeros}
				emptyAction={<button type="button">Registrar movimiento</button>}
			/>,
		);

		expect(screen.getByText("Sin movimientos en este periodo.")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Registrar movimiento" })).toBeInTheDocument();
		expect(screen.getByText("0 movimientos")).toBeInTheDocument();
		expect(container.querySelectorAll("[data-tone]")).toHaveLength(0);
		expect(screen.queryByRole("img", { name: /Gasto sobre ingresos/ })).not.toBeInTheDocument();
	});
});
