import type { Meta, StoryObj } from "@storybook/react-vite";
import { CashFlowMobileMetric } from "@/components/transactions/cash-flow-kpi-card-mobile/components/cash-flow-mobile-metric";
import { CASH_FLOW_KPI_FIXTURES } from "@/content/transactions/cashFlowKpiFixtures";

const meta = {
	title: "Transactions/CashFlowKpiCardMobile/CashFlowMobileMetric",
	component: CashFlowMobileMetric,
	parameters: { layout: "centered" },
	tags: ["autodocs"],
	decorators: [
		(Story) => (
			<div className="w-40">
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof CashFlowMobileMetric>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Income: Story = {
	args: {
		metric: "income",
		info: CASH_FLOW_KPI_FIXTURES.withComparison.info,
		isEmpty: false,
		isDayPeriod: false,
	},
};

export const ExpensesWithRefunds: Story = {
	args: {
		metric: "expenses",
		info: CASH_FLOW_KPI_FIXTURES.negativeExpenses.info,
		isEmpty: false,
		isDayPeriod: false,
	},
};

export const NewToday: Story = {
	args: {
		metric: "expenses",
		info: CASH_FLOW_KPI_FIXTURES.changeNull.info,
		isEmpty: false,
		isDayPeriod: true,
	},
};
