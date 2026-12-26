import type { Meta, StoryObj } from "@storybook/react-vite";
import { CashFlowNetCard } from "@/components/transactions/cash-flow-net-card";
import { CASH_FLOW_KPI_FIXTURES } from "@/content/transactions/cashFlowKpiFixtures";

const meta = {
	title: "Transactions/CashFlowNetCard",
	component: CashFlowNetCard,
	parameters: { layout: "padded" },
	tags: ["autodocs"],
	decorators: [
		(Story) => (
			<div className="max-w-xl bg-gradient-to-br from-primary/10 via-background to-primary/15 p-6">
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof CashFlowNetCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithComparison: Story = { args: CASH_FLOW_KPI_FIXTURES.withComparison };

export const SignFlip: Story = { args: CASH_FLOW_KPI_FIXTURES.netFlowSignFlip };

export const PreviousZero: Story = { args: CASH_FLOW_KPI_FIXTURES.changeNull };

export const WithoutComparison: Story = { args: CASH_FLOW_KPI_FIXTURES.comparisonNull };

export const Empty: Story = {
	args: {
		...CASH_FLOW_KPI_FIXTURES.allZeros,
		emptyAction: (
			<button
				type="button"
				className="font-semibold text-primary hover:underline"
			>
				Registrar movimiento
			</button>
		),
	},
};
