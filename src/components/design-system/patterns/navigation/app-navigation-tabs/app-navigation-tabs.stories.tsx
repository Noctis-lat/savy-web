import type { Meta, StoryObj } from "@storybook/react-vite";
import { CalendarClock, Plus, Receipt, Repeat } from "lucide-react";
import { MemoryRouter, Route, Routes } from "react-router";
import { AppNavigationTabs } from "@/components/design-system/patterns/navigation/app-navigation-tabs";
import { Button } from "@/components/ui/button";

const STORY_TABS = [
	{ label: "Suscripciones", value: "/subscriptions", icon: Repeat },
	{ label: "Servicios", value: "/bills", icon: Receipt },
	{ label: "Gastos recurrentes", value: "/payments", icon: CalendarClock },
] as const;

const meta = {
	title: "Design System/Navigation/AppNavigationTabs",
	component: AppNavigationTabs,
	parameters: { layout: "padded" },
	tags: ["autodocs"],
	args: { config: STORY_TABS },
	decorators: [
		(Story) => (
			<MemoryRouter initialEntries={["/subscriptions"]}>
				<Routes>
					<Route element={<Story />}>
						{STORY_TABS.map((tab) => (
							<Route
								key={tab.value}
								path={tab.value}
								element={<p className="pt-4 text-sm text-muted-foreground">{tab.label}</p>}
							/>
						))}
					</Route>
				</Routes>
			</MemoryRouter>
		),
	],
} satisfies Meta<typeof AppNavigationTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Line: Story = {
	args: { variant: "line" },
};

export const WithAction: Story = {
	args: {
		action: (
			<Button>
				<Plus />
				Nueva suscripción
			</Button>
		),
	},
};
