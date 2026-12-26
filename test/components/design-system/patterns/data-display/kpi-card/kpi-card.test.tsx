import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { KpiCard } from "@/components/design-system/patterns/data-display/kpi-card";

const getDeltaRow = (deltaText: string): HTMLElement => {
	const deltaValue = screen.getByText(deltaText, { exact: false });
	const deltaRow = deltaValue.parentElement;
	if (!deltaRow) throw new Error("Delta row not found");
	return deltaRow;
};

describe("KpiCard", () => {
	describe("default polarity", () => {
		it("colors a positive delta as good", () => {
			render(
				<KpiCard
					label="Ingresos"
					value="$1,000.00"
					delta={5.2}
				/>,
			);

			const deltaRow = getDeltaRow("+5.20%");
			expect(deltaRow).toHaveClass("text-primary");
			expect(deltaRow).not.toHaveClass("text-destructive");
		});

		it("colors a negative delta as bad", () => {
			render(
				<KpiCard
					label="Ingresos"
					value="$1,000.00"
					delta={-3.1}
				/>,
			);

			const deltaRow = getDeltaRow("-3.10%");
			expect(deltaRow).toHaveClass("text-destructive");
			expect(deltaRow).not.toHaveClass("text-primary");
		});
	});

	describe("positive-is-bad polarity", () => {
		it("colors a positive delta as bad but keeps the up sign", () => {
			render(
				<KpiCard
					label="Gastos"
					value="$1,000.00"
					delta={12.5}
					deltaPolarity="positive-is-bad"
				/>,
			);

			const deltaRow = getDeltaRow("+12.50%");
			expect(deltaRow).toHaveClass("text-destructive");
			expect(deltaRow).not.toHaveClass("text-primary");
		});

		it("colors a negative delta as good", () => {
			render(
				<KpiCard
					label="Gastos"
					value="$1,000.00"
					delta={-8.3}
					deltaPolarity="positive-is-bad"
				/>,
			);

			const deltaRow = getDeltaRow("-8.30%");
			expect(deltaRow).toHaveClass("text-primary");
			expect(deltaRow).not.toHaveClass("text-destructive");
		});
	});

	it("renders a zero delta as muted", () => {
		render(
			<KpiCard
				label="Ingresos"
				value="$1,000.00"
				delta={0}
				deltaPolarity="positive-is-bad"
			/>,
		);

		const deltaRow = getDeltaRow("0.00%");
		expect(deltaRow).toHaveClass("text-muted-foreground");
		expect(deltaRow).not.toHaveClass("text-primary");
		expect(deltaRow).not.toHaveClass("text-destructive");
	});

	it("renders no delta row without a delta", () => {
		render(
			<KpiCard
				label="Ingresos"
				value="$1,000.00"
			/>,
		);

		expect(screen.queryByText("%", { exact: false })).not.toBeInTheDocument();
	});
});
