import type { Meta, StoryObj } from "@storybook/react-vite";
import { CashFlowPeriodContext } from "@/components/transactions/cash-flow-period-context";
import { CASH_FLOW_KPI_FIXTURES } from "@/content/transactions/cashFlowKpiFixtures";

const meta = {
	title: "Transactions/CashFlowPeriodContext",
	component: CashFlowPeriodContext,
	parameters: { layout: "padded" },
	tags: ["autodocs"],
} satisfies Meta<typeof CashFlowPeriodContext>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithComparison: Story = {
	args: { context: CASH_FLOW_KPI_FIXTURES.withComparison.context },
};

export const Today: Story = {
	args: { context: CASH_FLOW_KPI_FIXTURES.changeNull.context },
};

export const AllTime: Story = {
	args: { context: CASH_FLOW_KPI_FIXTURES.comparisonNull.context },
};
