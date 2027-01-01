import type { Meta, StoryObj } from "@storybook/react-vite";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fn } from "storybook/test";
import { CreateSubscription } from "@/components/subscriptions/create-subscription";

const queryClient = new QueryClient({
	defaultOptions: {
		queries: { retry: false },
		mutations: { retry: false },
	},
});

const meta = {
	title: "Subscriptions/CreateSubscription",
	component: CreateSubscription,
	parameters: { layout: "centered" },
	tags: ["autodocs"],
	decorators: [
		(Story) => (
			<QueryClientProvider client={queryClient}>
				<Story />
			</QueryClientProvider>
		),
	],
} satisfies Meta<typeof CreateSubscription>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ButtonMode: Story = {
	args: { mode: "button" },
};

export const IconMode: Story = {
	args: { mode: "icon" },
};

export const CardMode: Story = {
	args: { mode: "card" },
	render: (args) => (
		<div className="w-80">
			<CreateSubscription {...args} />
		</div>
	),
};

/** Controlled by the parent: no trigger is rendered, the modal follows `open`. */
export const Controlled: Story = {
	args: { open: true, onOpenChange: fn() },
};
