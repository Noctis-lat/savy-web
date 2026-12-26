import type { Meta, StoryObj } from "@storybook/react-vite";
import { CashFlowDeltaPill } from "@/components/transactions/cash-flow-delta-pill";

const meta = {
	title: "Transactions/CashFlowDeltaPill",
	component: CashFlowDeltaPill,
	parameters: { layout: "centered" },
	tags: ["autodocs"],
} satisfies Meta<typeof CashFlowDeltaPill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Good: Story = {
	args: {
		delta: { kind: "percent", percent: 60.22, difference: 535950, direction: "up", tone: "good" },
	},
};

export const Bad: Story = {
	args: {
		delta: { kind: "percent", percent: 20.75, difference: 660000, direction: "up", tone: "bad" },
	},
};

export const GoodDecrease: Story = {
	args: {
		delta: {
			kind: "percent",
			percent: -13.55,
			difference: -285950,
			direction: "down",
			tone: "good",
		},
	},
};

export const Amount: Story = {
	args: {
		delta: {
			kind: "amount",
			difference: -460000,
			direction: "down",
			tone: "bad",
			reason: "sign-flip",
		},
	},
};

export const New: Story = {
	args: { delta: { kind: "new", tone: "neutral" } },
};

export const Unchanged: Story = {
	args: { delta: { kind: "unchanged", tone: "neutral" } },
};

export const UnchangedToday: Story = {
	args: { delta: { kind: "unchanged", tone: "neutral" }, isDayPeriod: true },
};

export const Compact: Story = {
	args: {
		delta: { kind: "percent", percent: 8.33, difference: 250000, direction: "up", tone: "good" },
		size: "compact",
	},
};
