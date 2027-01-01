import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type React from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { AppNavigationTabs } from "@/components/design-system/patterns/navigation/app-navigation-tabs";

const TABS = [
	{ label: "Primero", value: "/first" },
	{ label: "Segundo", value: "/second" },
] as const;

const renderTabs = (initialPath: string, action?: React.ReactNode): void => {
	const router = createMemoryRouter(
		[
			{
				element: (
					<AppNavigationTabs
						config={TABS}
						action={action}
					/>
				),
				children: [
					{ path: "/first", element: <p>first-content</p> },
					{ path: "/second", element: <p>second-content</p> },
				],
			},
		],
		{ initialEntries: [initialPath] },
	);

	render(<RouterProvider router={router} />);
};

describe("AppNavigationTabs", () => {
	it("selects the tab that matches the pathname", async () => {
		renderTabs("/second");

		expect(await screen.findByText("second-content")).toBeInTheDocument();
		expect(screen.getByRole("tab", { name: "Segundo" })).toHaveAttribute("aria-selected", "true");
		expect(screen.getByRole("tab", { name: "Primero" })).toHaveAttribute("aria-selected", "false");
	});

	it("renders the trailing action next to the tab list", async () => {
		renderTabs("/first", <button type="button">Agregar</button>);

		expect(await screen.findByRole("button", { name: "Agregar" })).toBeInTheDocument();
		expect(screen.getByRole("tablist")).toBeInTheDocument();
	});

	it("navigates to the clicked tab", async () => {
		const user = userEvent.setup();
		renderTabs("/first");

		await screen.findByText("first-content");
		await user.click(screen.getByRole("tab", { name: "Segundo" }));

		expect(await screen.findByText("second-content")).toBeInTheDocument();
		expect(screen.getByRole("tab", { name: "Segundo" })).toHaveAttribute("aria-selected", "true");
	});
});
