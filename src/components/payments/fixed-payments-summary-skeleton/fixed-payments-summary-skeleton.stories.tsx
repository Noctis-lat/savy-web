import type { Meta, StoryObj } from "@storybook/react-vite";
import { FixedPaymentsSummarySkeleton } from "@/components/payments/fixed-payments-summary-skeleton";

const meta = {
	title: "Payments/FixedPaymentsSummarySkeleton",
	component: FixedPaymentsSummarySkeleton,
	parameters: { layout: "padded" },
	tags: ["autodocs"],
	render: (args) => (
		<div className="max-w-xl">
			<FixedPaymentsSummarySkeleton {...args} />
		</div>
	),
} satisfies Meta<typeof FixedPaymentsSummarySkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
