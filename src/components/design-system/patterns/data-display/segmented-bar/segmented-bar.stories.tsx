import type { Meta, StoryObj } from "@storybook/react-vite";
import { SegmentedBar } from "@/components/design-system/patterns/data-display/segmented-bar";
import { formatCurrency } from "@/utils/formatters/formatCurrency";

const meta = {
	title: "Design System/Data Display/SegmentedBar",
	component: SegmentedBar,
	parameters: { layout: "centered" },
	tags: ["autodocs"],
	render: (args) => (
		<div className="w-96">
			<SegmentedBar {...args} />
		</div>
	),
} satisfies Meta<typeof SegmentedBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		ariaLabel: "Pagos fijos al mes por tipo",
		formatValue: (value) => formatCurrency(value),
		segments: [
			{ id: "subscriptions", label: "Suscripciones", value: 45000, colorClassName: "bg-primary" },
			{ id: "services", label: "Servicios", value: 120000, colorClassName: "bg-amber-500" },
			{ id: "recurring", label: "Recurrentes", value: 800000, colorClassName: "bg-indigo-500" },
		],
	},
};

export const WithZeroSegment: Story = {
	args: {
		...Default.args,
		segments: [
			{ id: "subscriptions", label: "Suscripciones", value: 45000, colorClassName: "bg-primary" },
			{ id: "services", label: "Servicios", value: 0, colorClassName: "bg-amber-500" },
			{ id: "recurring", label: "Recurrentes", value: 80000, colorClassName: "bg-indigo-500" },
		],
	},
};

export const Empty: Story = {
	args: {
		...Default.args,
		segments: [
			{ id: "subscriptions", label: "Suscripciones", value: 0, colorClassName: "bg-primary" },
			{ id: "services", label: "Servicios", value: 0, colorClassName: "bg-amber-500" },
		],
	},
};

export const WithoutLegend: Story = {
	args: {
		...Default.args,
		showLegend: false,
	},
};
