import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { NextChargeCard } from "@/components/payments/next-charge-card";

const TODAY = new Date(2027, 0, 12);

const NETFLIX: RecurringExpense = {
	id: "netflix",
	profileId: "profile-1",
	name: "Netflix",
	amount: 29900,
	frequency: "MONTHLY",
	billingDays: [15],
	type: "SUBSCRIPTION",
	accountId: "account-1",
	isActive: true,
	createdAt: "2026-02-03T18:00:00.000Z",
	updatedAt: "2026-02-03T18:00:00.000Z",
};

const meta = {
	title: "Payments/NextChargeCard",
	component: NextChargeCard,
	parameters: { layout: "padded" },
	tags: ["autodocs"],
	args: {
		today: TODAY,
		nextCharge: { recurringExpense: NETFLIX, date: new Date(2027, 0, 15), sameDayCount: 0 },
	},
	decorators: [
		(Story) => (
			<MemoryRouter>
				<div className="max-w-sm">
					<Story />
				</div>
			</MemoryRouter>
		),
	],
} satisfies Meta<typeof NextChargeCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tomorrow: Story = {
	args: {
		nextCharge: { recurringExpense: NETFLIX, date: new Date(2027, 0, 13), sameDayCount: 2 },
	},
};

export const WithoutCharges: Story = {
	args: { nextCharge: undefined },
};
