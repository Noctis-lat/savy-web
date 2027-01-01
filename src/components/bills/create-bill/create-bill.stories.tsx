import type { Meta, StoryObj } from "@storybook/react-vite";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fn } from "storybook/test";
import { CreateBill } from "@/components/bills/create-bill";

const queryClient = new QueryClient({
	defaultOptions: {
		queries: { retry: false },
		mutations: { retry: false },
	},
});

const meta = {
	title: "Bills/CreateBill",
	component: CreateBill,
	parameters: { layout: "centered" },
	tags: ["autodocs"],
	decorators: [
		(Story) => (
			<QueryClientProvider client={queryClient}>
				<Story />
			</QueryClientProvider>
		),
	],
} satisfies Meta<typeof CreateBill>;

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
			<CreateBill {...args} />
		</div>
	),
};

/** Controlled by the parent: no trigger is rendered, the modal follows `open`. */
export const Controlled: Story = {
	args: { open: true, onOpenChange: fn() },
};
