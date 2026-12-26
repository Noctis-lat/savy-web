import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CashFlowKpiCardMobile } from "@/components/transactions/cash-flow-kpi-card-mobile";
import { CASH_FLOW_KPI_FIXTURES } from "@/content/transactions/cashFlowKpiFixtures";

const pillOf = (text: string): Element | null => screen.getByText(text).closest("[data-tone]");

describe("CashFlowKpiCardMobile", () => {
	it("summarizes the period with compact percent pills and the compared range", () => {
		render(<CashFlowKpiCardMobile {...CASH_FLOW_KPI_FIXTURES.withComparison} />);

		expect(screen.getByText("Balance neto · Este mes")).toBeInTheDocument();
		expect(pillOf("60.2%")).toHaveClass("text-primary", "text-[11px]");
		expect(pillOf("8.3%")).toHaveClass("text-primary");
		expect(pillOf("13.6%")).toHaveClass("text-primary");
		expect(screen.queryByText("+$2,500.00")).not.toBeInTheDocument();
		expect(screen.getByText("1–26 dic vs 1–26 nov")).toBeInTheDocument();
	});

	it("hides deltas and the footer without a comparison", () => {
		const { container } = render(
			<CashFlowKpiCardMobile {...CASH_FLOW_KPI_FIXTURES.comparisonNull} />,
		);

		expect(container.querySelectorAll("[data-tone]")).toHaveLength(0);
		expect(container.textContent).not.toMatch(/\bvs\b/);
	});

	it("uses neutral pills when the previous range was zero", () => {
		const { container } = render(<CashFlowKpiCardMobile {...CASH_FLOW_KPI_FIXTURES.changeNull} />);

		expect(pillOf("Nuevo")).toHaveClass("text-muted-foreground");
		expect(pillOf("Igual que ayer")).toHaveClass("text-muted-foreground");
		expect(container.textContent).not.toMatch(/0%|∞|NaN|Infinity/);
	});

	it("flags refunds under negative expenses", () => {
		render(<CashFlowKpiCardMobile {...CASH_FLOW_KPI_FIXTURES.negativeExpenses} />);

		expect(screen.getByText("Incluye devoluciones")).toBeInTheDocument();
		expect(pillOf("−$5,230.00")).toHaveClass("text-primary");
	});

	it("shows the zero state without pills or the spend bar", () => {
		const { container } = render(
			<CashFlowKpiCardMobile
				{...CASH_FLOW_KPI_FIXTURES.allZeros}
				emptyAction={<button type="button">Registrar movimiento</button>}
			/>,
		);

		expect(screen.getByText("Sin movimientos en este periodo.")).toBeInTheDocument();
		expect(container.querySelectorAll("[data-tone]")).toHaveLength(0);
		expect(screen.queryByRole("img", { name: /Gasto sobre ingresos/ })).not.toBeInTheDocument();
	});

	it("can hide the zero-state hint when the totals are unavailable", () => {
		render(
			<CashFlowKpiCardMobile
				{...CASH_FLOW_KPI_FIXTURES.allZeros}
				showEmptyState={false}
			/>,
		);

		expect(screen.queryByText("Sin movimientos en este periodo.")).not.toBeInTheDocument();
	});
});
