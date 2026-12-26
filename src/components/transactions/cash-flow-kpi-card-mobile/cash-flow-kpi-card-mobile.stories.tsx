import type { Meta, StoryObj } from "@storybook/react-vite";
import { CashFlowKpiCardMobile } from "@/components/transactions/cash-flow-kpi-card-mobile";
import { CASH_FLOW_KPI_FIXTURES } from "@/content/transactions/cashFlowKpiFixtures";

const meta = {
	title: "Transactions/CashFlowKpiCardMobile",
	component: CashFlowKpiCardMobile,
	parameters: { layout: "fullscreen" },
	tags: ["autodocs"],
	decorators: [
		(Story) => (
			<div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-primary/15 p-4">
				<div className="mx-auto w-full max-w-[358px]">
					<Story />
				</div>
			</div>
		),
	],
} satisfies Meta<typeof CashFlowKpiCardMobile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithComparison: Story = { args: CASH_FLOW_KPI_FIXTURES.withComparison };

export const ComparisonNull: Story = { args: CASH_FLOW_KPI_FIXTURES.comparisonNull };

export const ChangeNull: Story = { args: CASH_FLOW_KPI_FIXTURES.changeNull };

export const NetFlowSignFlip: Story = { args: CASH_FLOW_KPI_FIXTURES.netFlowSignFlip };

export const NegativeExpenses: Story = { args: CASH_FLOW_KPI_FIXTURES.negativeExpenses };

export const AllZeros: Story = {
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
