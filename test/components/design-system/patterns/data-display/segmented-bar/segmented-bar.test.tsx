import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SegmentedBar } from "@/components/design-system/patterns/data-display/segmented-bar";

const SEGMENTS = [
	{ id: "subscriptions", label: "Suscripciones", value: 100, colorClassName: "bg-primary" },
	{ id: "services", label: "Servicios", value: 0, colorClassName: "bg-amber-500" },
	{ id: "recurring", label: "Recurrentes", value: 300, colorClassName: "bg-indigo-500" },
] as const;

const getSegments = (container: HTMLElement): HTMLElement[] =>
	Array.from(container.querySelectorAll<HTMLElement>('[data-slot="segmented-bar-segment"]'));

describe("SegmentedBar", () => {
	it("renders an accessible bar with proportional segment widths", () => {
		const { container } = render(
			<SegmentedBar
				segments={SEGMENTS}
				ariaLabel="Pagos fijos por tipo"
			/>,
		);

		expect(screen.getByRole("img", { name: "Pagos fijos por tipo" })).toBeInTheDocument();
		const segments = getSegments(container);
		expect(segments.map((segment) => segment.style.width)).toEqual(["25%", "75%"]);
		expect(segments[0]).toHaveClass("bg-primary");
		expect(segments[1]).toHaveClass("bg-indigo-500");
	});

	it("hides zero-value segments from the bar but keeps them in the legend", () => {
		const { container } = render(
			<SegmentedBar
				segments={SEGMENTS}
				ariaLabel="Pagos fijos por tipo"
			/>,
		);

		expect(container.querySelector(".bg-amber-500[data-slot]")).toBeNull();
		expect(screen.getAllByRole("listitem")).toHaveLength(3);
		expect(screen.getByText("Servicios")).toBeInTheDocument();
	});

	it("renders an empty track when the total is zero", () => {
		const { container } = render(
			<SegmentedBar
				segments={[{ id: "empty", label: "Vacío", value: 0, colorClassName: "bg-primary" }]}
				ariaLabel="Sin pagos"
			/>,
		);

		expect(screen.getByRole("img", { name: "Sin pagos" })).toBeInTheDocument();
		expect(getSegments(container)).toHaveLength(0);
	});

	it("formats the legend values", () => {
		render(
			<SegmentedBar
				segments={SEGMENTS}
				ariaLabel="Pagos fijos por tipo"
				formatValue={(value) => `$${value / 100}`}
			/>,
		);

		const legend = screen.getByRole("list");
		const recurringItem = within(legend).getByText("Recurrentes").closest("li");
		expect(recurringItem).toHaveTextContent("$3");
		expect(within(legend).getByText("$0")).toBeInTheDocument();
	});

	it("hides the legend when requested", () => {
		render(
			<SegmentedBar
				segments={SEGMENTS}
				ariaLabel="Pagos fijos por tipo"
				showLegend={false}
			/>,
		);

		expect(screen.queryByRole("list")).not.toBeInTheDocument();
	});
});
