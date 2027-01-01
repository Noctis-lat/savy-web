import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { GlassCard } from "@/components/design-system/patterns/glass-card";
import { FixedPaymentRow } from "@/components/payments/fixed-payment-row";

const TODAY = new Date(2027, 0, 12);

const RENT: RecurringExpense = {
	id: "rent",
	profileId: "profile-1",
	name: "Renta",
	amount: 1200000,
	frequency: "MONTHLY",
	billingDays: [13],
	type: "UNCLASSIFIED",
	accountId: "account-1",
	isActive: true,
	createdAt: "2026-02-03T18:00:00.000Z",
	updatedAt: "2026-02-03T18:00:00.000Z",
};

const meta = {
	title: "Payments/FixedPaymentRow",
	component: FixedPaymentRow,
	parameters: { layout: "padded" },
	tags: ["autodocs"],
	args: {
		recurringExpense: RENT,
		nextChargeDate: new Date(2027, 0, 13),
		today: TODAY,
		showTypeTag: true,
	},
	decorators: [
		(Story) => (
			<MemoryRouter>
				<GlassCard className="max-w-xl gap-0 overflow-hidden p-0">
					<Story />
				</GlassCard>
			</MemoryRouter>
		),
	],
} satisfies Meta<typeof FixedPaymentRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CustomColorAndIcon: Story = {
	args: {
		recurringExpense: {
			...RENT,
			name: "Spotify",
			type: "SUBSCRIPTION",
			amount: 11500,
			color: "#1DB954",
			icon: "music",
		},
		nextChargeDate: new Date(2027, 0, 20),
	},
};

export const WithoutTypeTag: Story = {
	args: { showTypeTag: false },
};

export const Inactive: Story = {
	args: { recurringExpense: { ...RENT, isActive: false } },
};
