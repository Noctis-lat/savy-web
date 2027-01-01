import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useQuerySubscriptions } from "@/hooks/subscriptions/useQuerySubscriptions";
import { Subscriptions } from "@/screens/app/subscriptions";

vi.mock("@/hooks/subscriptions/useQuerySubscriptions", () => ({ useQuerySubscriptions: vi.fn() }));
vi.mock("@/screens/app/fixed-payments/components/fixed-payments-type-summary", () => ({
	FixedPaymentsTypeSummary: ({ type }: { type: RecurringExpenseType }) => (
		<div>fixed-payments-summary-{type}</div>
	),
}));
vi.mock("@/screens/app/subscriptions/components/subscriptions-filters", () => ({
	SubscriptionsFilters: () => <div>subscriptions-filters</div>,
}));
vi.mock("@/screens/app/subscriptions/components/subscriptions-list", () => ({
	SubscriptionsList: () => <div>subscriptions-list</div>,
}));

type QuerySubscriptionsResult = ReturnType<typeof useQuerySubscriptions>;

const INFO_FIXTURE = {} as RecurringByTypeInfo;

const mockQuerySubscriptions = (overrides: Partial<QuerySubscriptionsResult>): void => {
	vi.mocked(useQuerySubscriptions).mockReturnValue({
		subscriptions: undefined,
		subscriptionsInfo: undefined,
		page: undefined,
		perPage: undefined,
		total: undefined,
		totalPages: undefined,
		isLoading: false,
		...overrides,
	});
};

describe("Subscriptions screen", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders the skeleton while loading", () => {
		mockQuerySubscriptions({ isLoading: true });

		const { container } = render(<Subscriptions />);

		expect(container.querySelector('[data-slot="skeleton"]')).toBeInTheDocument();
	});

	it("renders the empty state when there is no info", () => {
		mockQuerySubscriptions({ subscriptionsInfo: undefined });

		render(<Subscriptions />);

		expect(screen.getByText("Sin suscripciones para mostrar")).toBeInTheDocument();
	});

	it("renders the type summary and content without its own create action or breadcrumbs", () => {
		mockQuerySubscriptions({ subscriptionsInfo: INFO_FIXTURE, total: 3 });

		render(<Subscriptions />);

		expect(screen.queryByRole("button", { name: "Nueva suscripción" })).not.toBeInTheDocument();
		expect(screen.getByText("fixed-payments-summary-SUBSCRIPTION")).toBeInTheDocument();
		expect(screen.getByText("subscriptions-filters")).toBeInTheDocument();
		expect(screen.getByText("subscriptions-list")).toBeInTheDocument();
		expect(screen.queryByText("Inicio")).not.toBeInTheDocument();
		expect(screen.queryByRole("navigation", { name: /breadcrumb/i })).not.toBeInTheDocument();
	});
});
