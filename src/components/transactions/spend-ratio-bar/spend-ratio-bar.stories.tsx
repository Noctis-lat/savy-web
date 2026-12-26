import type { Meta, StoryObj } from "@storybook/react-vite";
import { SpendRatioBar } from "@/components/transactions/spend-ratio-bar";

const meta = {
	title: "Transactions/SpendRatioBar",
	component: SpendRatioBar,
	parameters: { layout: "padded" },
	tags: ["autodocs"],
	decorators: [
		(Story) => (
			<div className="max-w-md">
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof SpendRatioBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const RatioWithMarker: Story = {
	args: {
		totalIncome: 3250000,
		totalExpenses: 1824050,
		previous: { totalIncome: 3000000, totalExpenses: 2110000 },
		previousLabel: "nov",
	},
};

export const RatioWithoutMarker: Story = {
	args: { totalIncome: 6650000, totalExpenses: 1226426 },
};

export const Overspent: Story = {
	args: {
		totalIncome: 3500000,
		totalExpenses: 3840000,
		previous: { totalIncome: 3300000, totalExpenses: 3180000 },
		previousLabel: "oct",
	},
};

export const MarkerNearTheEnd: Story = {
	args: {
		totalIncome: 1000000,
		totalExpenses: 400000,
		previous: { totalIncome: 1000000, totalExpenses: 930000 },
		previousLabel: "13–19 dic",
	},
};

export const NoIncome: Story = {
	args: { totalIncome: 0, totalExpenses: 20000 },
};
