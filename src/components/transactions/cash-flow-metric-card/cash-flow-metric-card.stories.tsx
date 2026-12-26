import type { Meta, StoryObj } from "@storybook/react-vite";
import { CashFlowMetricCard } from "@/components/transactions/cash-flow-metric-card";
import { CASH_FLOW_KPI_FIXTURES } from "@/content/transactions/cashFlowKpiFixtures";

const meta = {
	title: "Transactions/CashFlowMetricCard",
	component: CashFlowMetricCard,
	parameters: { layout: "padded" },
	tags: ["autodocs"],
	decorators: [
		(Story) => (
			<div className="max-w-xs bg-gradient-to-br from-primary/10 via-background to-primary/15 p-6">
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof CashFlowMetricCard>;

export default meta;
type Story = StoryObj<typeof meta>;

const { withComparison, changeNull, negativeExpenses, comparisonNull, allZeros } =
	CASH_FLOW_KPI_FIXTURES;

export const Income: Story = {
	args: {
		metric: "income",
		info: withComparison.info,
		isEmpty: false,
		context: withComparison.context,
	},
};

export const Expenses: Story = {
	args: {
		metric: "expenses",
		info: withComparison.info,
		isEmpty: false,
		context: withComparison.context,
	},
};

export const IncomeUnchangedAtZero: Story = {
	args: { metric: "income", info: changeNull.info, isEmpty: false, context: changeNull.context },
};

export const ExpensesNew: Story = {
	args: { metric: "expenses", info: changeNull.info, isEmpty: false, context: changeNull.context },
};

export const ExpensesWithRefunds: Story = {
	args: {
		metric: "expenses",
		info: negativeExpenses.info,
		isEmpty: false,
		context: negativeExpenses.context,
	},
};

export const WithoutComparison: Story = {
	args: {
		metric: "income",
		info: comparisonNull.info,
		isEmpty: false,
		context: comparisonNull.context,
	},
};

export const Empty: Story = {
	args: { metric: "expenses", info: allZeros.info, isEmpty: true, context: allZeros.context },
};
