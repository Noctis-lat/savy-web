import type { Meta, StoryObj } from "@storybook/react-vite";
import { FixedPaymentsSummary } from "@/components/payments/fixed-payments-summary";

const meta = {
	title: "Payments/FixedPaymentsSummary",
	component: FixedPaymentsSummary,
	parameters: { layout: "padded" },
	tags: ["autodocs"],
	args: {
		monthlyByType: { SUBSCRIPTION: 45900, SERVICE: 128000, UNCLASSIFIED: 850000 },
		activeCount: 7,
	},
	render: (args) => (
		<div className="max-w-xl">
			<FixedPaymentsSummary {...args} />
		</div>
	),
} satisfies Meta<typeof FixedPaymentsSummary>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllTypes: Story = {};

export const SelectedType: Story = {
	args: { selectedType: "SUBSCRIPTION", selectedCount: 3 },
};

export const Empty: Story = {
	args: {
		monthlyByType: { SUBSCRIPTION: 0, SERVICE: 0, UNCLASSIFIED: 0 },
		activeCount: 0,
	},
};
